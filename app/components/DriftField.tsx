"use client";

import { useEffect, useRef, useState } from "react";
import { driftObjectConfigs, type DriftObjectConfig } from "../config/driftObjects";
import { DriftObject } from "./DriftObject";

export type DriftInstance = {
  uid: number;
  config: DriftObjectConfig;
  size: number;
  duration: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  rotation: number;
  bob: number;
  retiring: boolean;
};

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function chooseConfig() {
  const total = driftObjectConfigs.reduce((sum, config) => sum + config.weight, 0);
  let cursor = Math.random() * total;
  for (const config of driftObjectConfigs) {
    cursor -= config.weight;
    if (cursor <= 0) return config;
  }
  return driftObjectConfigs[0];
}

export function DriftField() {
  const [objects, setObjects] = useState<DriftInstance[]>([]);
  const nextUid = useRef(0);

  useEffect(() => {
    let spawnTimer = 0;
    const removalTimers = new Set<number>();
    let cancelled = false;

    const spawn = () => {
      if (cancelled) return;
      const config = chooseConfig();
      const uid = nextUid.current;
      nextUid.current += 1;
      const x0 = randomBetween(31, 69);
      const x2 = clamp(x0 + config.motion.approachAngle + randomBetween(-8, 8), 11, 89);
      const y2 = randomBetween(78.5, 82.5) + config.strandability * 2.2;
      const instance: DriftInstance = {
        uid,
        config,
        size: randomBetween(config.size.min, config.size.max),
        duration: randomBetween(config.motion.duration.min, config.motion.duration.max),
        x0,
        y0: randomBetween(39, 43),
        x1: x0 + (x2 - x0) * 0.58 + randomBetween(-1.3, 1.3),
        y1: randomBetween(57, 61),
        x2,
        y2,
        rotation: config.motion.rotation * randomBetween(0.74, 1.16),
        bob: config.motion.bob,
        retiring: false,
      };

      setObjects((current) => {
        const settled = current.filter((item) => !item.retiring);
        if (settled.length < 6) return [...current, instance];
        const oldest = settled[0];
        const removalTimer = window.setTimeout(() => {
          setObjects((items) => items.filter((item) => item.uid !== oldest.uid));
          removalTimers.delete(removalTimer);
        }, 10_000);
        removalTimers.add(removalTimer);
        return [...current.map((item) => item.uid === oldest.uid ? { ...item, retiring: true } : item), instance];
      });

      spawnTimer = window.setTimeout(spawn, randomBetween(20_000, 60_000));
    };

    spawnTimer = window.setTimeout(spawn, randomBetween(6_000, 13_000));

    return () => {
      cancelled = true;
      window.clearTimeout(spawnTimer);
      removalTimers.forEach((timer) => window.clearTimeout(timer));
      removalTimers.clear();
    };
  }, []);

  return (
    <div className="driftField">
      {objects.map((object) => <DriftObject key={object.uid} object={object} />)}
    </div>
  );
}
