"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const oceanVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uReducedMotion;
  varying vec3 vWorld;
  varying float vElevation;

  void main() {
    vec3 transformed = position;
    float depth = position.y;
    float broad = sin(depth * 0.46 + uTime * 0.43) * 0.13;
    float crossing = sin(position.x * 0.58 - depth * 0.25 + uTime * 0.29) * 0.075;
    float detail = sin(depth * 1.55 + position.x * 0.9 + uTime * 0.68) * 0.027;
    float motion = mix(1.0, 0.18, uReducedMotion);
    float horizonCalm = mix(0.09, 1.0, smoothstep(-22.0, -5.0, depth));
    float worldDepth = depth - 10.0;
    float shoreFlatten = 1.0 - smoothstep(1.1, 3.6, worldDepth);
    float elevation = (broad + crossing + detail) * motion * horizonCalm * shoreFlatten;
    transformed.z += elevation;
    vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
    vWorld = worldPosition.xyz;
    vElevation = elevation;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const oceanFragmentShader = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uShore;
  uniform float uReducedMotion;
  varying vec3 vWorld;
  varying float vElevation;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }

  float noise21(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0)), f.x), f.y);
  }

  void main() {
    float motion = mix(1.0, 0.16, uReducedMotion);
    float edge = uShore
      + sin(vWorld.x * 0.38 + uTime * 0.19 * motion) * 0.24
      + sin(vWorld.x * 1.14 - uTime * 0.12 * motion) * 0.075;
    float waterDepth = edge - vWorld.z;
    if (waterDepth < 0.0) {
      float grit = hash21(floor(vWorld.xz * 38.0));
      float damp = 1.0 - smoothstep(0.0, 6.2, -waterDepth);
      vec3 drySand = vec3(0.056, 0.056, 0.052);
      vec3 wetSand = vec3(0.022, 0.030, 0.032);
      vec3 sandColor = mix(drySand, wetSand, damp * 0.9);
      float thinReflection = exp(-abs(vWorld.x) * 0.52) * damp;
      sandColor += vec3(0.025, 0.037, 0.04) * thinReflection;
      sandColor += (grit - 0.5) * 0.005;
      gl_FragColor = vec4(sandColor, 1.0);
      return;
    }

    vec3 dx = dFdx(vWorld);
    vec3 dy = dFdy(vWorld);
    vec3 normal = normalize(cross(dx, dy));
    if (normal.y < 0.0) normal *= -1.0;
    vec3 viewDirection = normalize(cameraPosition - vWorld);
    vec3 moonDirection = normalize(vec3(-0.28, 0.86, -0.42));

    float fresnel = pow(1.0 - max(dot(normal, viewDirection), 0.0), 3.2);
    float specular = pow(max(dot(reflect(-moonDirection, normal), viewDirection), 0.0), 76.0);
    float distanceFade = smoothstep(-34.0, 5.0, vWorld.z);
    vec3 deep = vec3(0.012, 0.027, 0.041);
    vec3 nearWater = vec3(0.026, 0.057, 0.071);
    vec3 color = mix(deep, nearWater, distanceFade * 0.74 + vElevation * 0.7);
    color += fresnel * vec3(0.025, 0.052, 0.068);

    float moonPath = exp(-abs((vWorld.x - 5.1) + sin(vWorld.z * 0.13) * 0.42) * (0.7 + max(vWorld.z, -8.0) * 0.012));
    moonPath *= smoothstep(-31.0, 1.5, vWorld.z);
    float grain = noise21(vWorld.xz * vec2(12.0, 6.0) + vec2(uTime * 0.14 * motion, -uTime * 0.09 * motion));
    float glitter = smoothstep(0.935, 0.995, grain) * moonPath;
    float silver = specular * 0.72 + glitter * 0.19;
    color += vec3(0.46, 0.55, 0.59) * silver;

    float breaker = sin(vWorld.z * 2.15 + uTime * 0.64 * motion + sin(vWorld.x * 0.71));
    float distantRidge = smoothstep(0.9, 0.995, breaker) * smoothstep(1.3, 5.5, waterDepth);
    color += distantRidge * vec3(0.045, 0.072, 0.082) * 0.42;

    float foamBand = 1.0 - smoothstep(0.04, 0.62, waterDepth);
    float foamNoise = noise21(vWorld.xz * vec2(1.7, 5.6) + vec2(uTime * 0.08 * motion, 0.0));
    float foam = foamBand * smoothstep(0.24, 0.79, foamNoise + foamBand * 0.36);
    color = mix(color, vec3(0.48, 0.56, 0.57), foam * 0.54);

    float horizonHaze = 1.0 - smoothstep(-33.0, -24.0, vWorld.z);
    color = mix(color, vec3(0.034, 0.055, 0.068), horizonHaze * 0.42);
    gl_FragColor = vec4(color, 0.985);
  }
`;

const sandVertexShader = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorld = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const sandFragmentShader = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uShore;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    float grit = hash21(floor(vWorld.xz * 38.0));
    float damp = 1.0 - smoothstep(uShore - 0.8, uShore + 6.5, vWorld.z);
    vec3 drySand = vec3(0.071, 0.071, 0.066);
    vec3 wetSand = vec3(0.026, 0.034, 0.037);
    vec3 color = mix(drySand, wetSand, damp * 0.88);
    float thinReflection = exp(-abs(vWorld.x) * 0.52) * damp;
    color += vec3(0.025, 0.038, 0.042) * thinReflection;
    color += (grit - 0.5) * 0.006;
    float trace = sin(vWorld.x * 0.45 + vWorld.z * 1.7 + uTime * 0.03);
    color += smoothstep(0.94, 1.0, trace) * damp * 0.006;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const foamVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uShore;
  uniform float uPixelRatio;
  uniform float uReducedMotion;
  varying float vLife;

  void main() {
    float motion = mix(1.0, 0.12, uReducedMotion);
    float seed = position.y;
    float x = position.x + sin(uTime * 0.11 * motion + seed * 19.0) * 0.08;
    float edge = uShore
      + sin(x * 0.38 + uTime * 0.19 * motion) * 0.24
      + sin(x * 1.14 - uTime * 0.12 * motion) * 0.075;
    float drift = fract(seed + uTime * (0.012 + seed * 0.006) * motion);
    vec3 p = vec3(x, 0.035 + sin(seed * 31.0 + uTime * 0.7 * motion) * 0.012, edge - position.z - drift * 0.18);
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (1.1 + seed * 2.4) * uPixelRatio * (14.0 / max(2.0, -mvPosition.z));
    vLife = sin(drift * 3.14159265);
  }
`;

const foamFragmentShader = /* glsl */ `
  precision mediump float;
  varying float vLife;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float alpha = smoothstep(0.5, 0.12, d) * vLife * 0.46;
    if (alpha < 0.025) discard;
    gl_FragColor = vec4(0.57, 0.65, 0.65, alpha);
  }
`;

export function Ocean() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = reducedQuery.matches ? 1 : 0;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 90);
    camera.position.set(0, 3.2, 10);
    camera.lookAt(0, 0, -14);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: window.innerWidth > 700,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.82;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const sharedShore = { value: 2.25 };
    const oceanMaterial = new THREE.ShaderMaterial({
      vertexShader: oceanVertexShader,
      fragmentShader: oceanFragmentShader,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uShore: sharedShore,
        uReducedMotion: { value: reduced },
      },
    });
    const compactViewport = window.innerWidth < 700;
    const viewAspect = Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1);
    const oceanGeometry = new THREE.PlaneGeometry(
      compactViewport ? 100 : 200,
      48,
      compactViewport ? 168 : 320,
      compactViewport ? 92 : 136,
    );
    const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.z = -10;
    ocean.renderOrder = 2;
    scene.add(ocean);

    const sandMaterial = new THREE.ShaderMaterial({
      vertexShader: sandVertexShader,
      fragmentShader: sandFragmentShader,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uShore: sharedShore,
      },
    });
    const sandGeometry = new THREE.PlaneGeometry(compactViewport ? 110 : 220, 34, 1, 1);
    const sand = new THREE.Mesh(sandGeometry, sandMaterial);
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(0, -0.38, 9);
    sand.renderOrder = 1;
    scene.add(sand);

    const foamCount = compactViewport
      ? 104
      : Math.round(168 * Math.min(Math.max(viewAspect / 1.7, 1), 1.8));
    const foamSpan = 29 * Math.max(1, viewAspect / 1.65);
    const foamPositions = new Float32Array(foamCount * 3);
    let seed = 7141;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < foamCount; index += 1) {
      foamPositions[index * 3] = (random() - 0.5) * foamSpan;
      foamPositions[index * 3 + 1] = random();
      foamPositions[index * 3 + 2] = random() * 0.72;
    }
    const foamGeometry = new THREE.BufferGeometry();
    foamGeometry.setAttribute("position", new THREE.BufferAttribute(foamPositions, 3));
    const foamMaterial = new THREE.ShaderMaterial({
      vertexShader: foamVertexShader,
      fragmentShader: foamFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uShore: sharedShore,
        uPixelRatio: { value: 1 },
        uReducedMotion: { value: reduced },
      },
    });
    const foam = new THREE.Points(foamGeometry, foamMaterial);
    foam.renderOrder = 3;
    scene.add(foam);

    const timer = new THREE.Timer();
    timer.connect(document);
    let frame = 0;
    let previousReducedFrame = 0;

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const pixelRatio = Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.35 : 1.65);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      foamMaterial.uniforms.uPixelRatio.value = pixelRatio;
    };

    const render = (timestamp: number) => {
      frame = window.requestAnimationFrame(render);
      if (reduced && timestamp - previousReducedFrame < 100) return;
      previousReducedFrame = timestamp;
      timer.update(timestamp);
      const time = timer.getElapsed();
      const motion = reduced ? 0.16 : 1;
      const shore = 2.25 + Math.sin(time * 0.31 * motion) * 0.86 + Math.sin(time * 0.137 * motion) * 0.38;
      sharedShore.value = shore;
      oceanMaterial.uniforms.uTime.value = time;
      sandMaterial.uniforms.uTime.value = time;
      foamMaterial.uniforms.uTime.value = time;
      renderer.render(scene, camera);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      timer.dispose();
      oceanGeometry.dispose();
      oceanMaterial.dispose();
      sandGeometry.dispose();
      sandMaterial.dispose();
      foamGeometry.dispose();
      foamMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="oceanCanvas" aria-hidden="true" />;
}
