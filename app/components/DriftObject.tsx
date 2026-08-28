"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PlaceholderShape } from "../config/driftObjects";
import type { DriftInstance } from "./DriftField";
import { AlienGlyph } from "./AlienGlyph";

type DriftStyle = CSSProperties & Record<`--${string}`, string>;

function Placeholder({ shape }: { shape: PlaceholderShape }) {
  if (shape === "vessel") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M29 17C44 9 67 19 73 36c5 15-2 39-18 48-17 9-35-5-34-24 0-14-4-34 8-43Z" />
        <path className="placeholderMark" d="M38 30c11 5 18 18 16 35M56 25c-2 12 3 24 12 31" />
      </svg>
    );
  }
  if (shape === "shard") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="m50 8 31 28-17 54-42-21 9-43Z" />
        <path className="placeholderMark" d="m50 8-4 47 18 35M31 26l15 29-24 14M46 55l35-19" />
      </svg>
    );
  }
  if (shape === "coil") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M18 59c-7-29 28-49 53-32 28 18 8 62-24 57-22-3-27-31-7-40 14-7 29 8 21 21-5 8-18 5-18-4" />
        <path className="placeholderMark" d="M20 70c16 12 42 20 61 3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M21 28 45 11l34 15 7 37-27 27-38-12L9 49Z" />
      <path className="placeholderMark" d="m21 28 24 22 34-24M45 50l14 40M9 49l36 1 41 13" />
      <circle className="placeholderVoid" cx="45" cy="50" r="9" />
    </svg>
  );
}

export function DriftObject({ object }: { object: DriftInstance }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [glyphVisible, setGlyphVisible] = useState(false);
  const [glyphVersion, setGlyphVersion] = useState(0);
  const glyphTimer = useRef<number | null>(null);
  const style: DriftStyle = {
    "--drift-size": `${object.size}px`,
    "--drift-duration": `${object.duration}s`,
    "--x-0": `${object.x0}vw`,
    "--y-0": `${object.y0}dvh`,
    "--x-1": `${object.x1}vw`,
    "--y-1": `${object.y1}dvh`,
    "--x-2": `${object.x2}vw`,
    "--y-2": `${object.y2}dvh`,
    "--y-lift": `${object.y2 - object.bob}dvh`,
    "--rotation-start": `${object.rotation * -0.35}deg`,
    "--rotation-mid": `${object.rotation * 0.62}deg`,
    "--rotation-end": `${object.rotation}deg`,
    "--bob": `${Math.max(object.bob * 0.42, 0.25)}px`,
  };

  useEffect(() => () => {
    if (glyphTimer.current !== null) window.clearTimeout(glyphTimer.current);
  }, []);

  const revealGlyph = () => {
    if (glyphTimer.current !== null) window.clearTimeout(glyphTimer.current);
    setGlyphVersion((version) => version + 1);
    setGlyphVisible(true);
    glyphTimer.current = window.setTimeout(() => setGlyphVisible(false), 4_600);
  };

  const showImage = object.config.imageAvailable && !imageFailed;

  return (
    <div className={`driftTrack${object.retiring ? " retiring" : ""}`} style={style}>
      <button className="driftButton" type="button" aria-label="漂着物に触れる" onClick={revealGlyph}>
        <span className="driftShadow" aria-hidden="true" />
        <span className="driftVisual" aria-hidden="true">
          {showImage ? (
            <Image
              src={object.config.imageSrc}
              alt="正体不明の漂着物"
              fill
              sizes={`${Math.ceil(object.config.size.max)}px`}
              loading="eager"
              unoptimized
              onError={() => setImageFailed(true)}
            />
          ) : <Placeholder shape={object.config.placeholder} />}
        </span>
        {glyphVisible ? (
          <span key={glyphVersion} className="alienCaption" aria-hidden="true">
            <AlienGlyph glyphId={object.config.glyphId} />
          </span>
        ) : null}
      </button>
    </div>
  );
}
