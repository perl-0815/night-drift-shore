export type PlaceholderShape = "relic" | "vessel" | "shard" | "coil";

export type DriftObjectConfig = {
  id: string;
  imageSrc: `/drift/${string}`;
  imageAvailable: boolean;
  weight: number;
  size: { min: number; max: number };
  glyphId: "hollow" | "tide" | "fold" | "signal";
  strandability: number;
  placeholder: PlaceholderShape;
  motion: {
    duration: { min: number; max: number };
    rotation: number;
    bob: number;
    approachAngle: number;
  };
};

type DriftSeed = Pick<
  DriftObjectConfig,
  "weight" | "size" | "glyphId" | "strandability" | "placeholder"
> & {
  file: number;
  duration: { min: number; max: number };
  rotation: number;
  bob: number;
  approachAngle: number;
};

const defineDrift = (seed: DriftSeed): DriftObjectConfig => ({
  id: `drift-${String(seed.file).padStart(2, "0")}`,
  imageSrc: `/drift/${seed.file}.png`,
  imageAvailable: true,
  weight: seed.weight,
  size: seed.size,
  glyphId: seed.glyphId,
  strandability: seed.strandability,
  placeholder: seed.placeholder,
  motion: {
    duration: seed.duration,
    rotation: seed.rotation,
    bob: seed.bob,
    approachAngle: seed.approachAngle,
  },
});

/**
 * Each seed maps directly to /public/drift/{file}.png. Weight controls relative
 * appearance frequency; strandability controls how deeply it rests on the sand.
 */
export const driftObjectConfigs: readonly DriftObjectConfig[] = [
  defineDrift({ file: 1, weight: 1, size: { min: 70, max: 98 }, glyphId: "tide", strandability: 0.86, placeholder: "vessel", duration: { min: 23, max: 31 }, rotation: -14, bob: 1.1, approachAngle: -5 }),
  defineDrift({ file: 7, weight: 0.7, size: { min: 56, max: 78 }, glyphId: "fold", strandability: 0.72, placeholder: "shard", duration: { min: 21, max: 29 }, rotation: 12, bob: 0.8, approachAngle: 4 }),
  defineDrift({ file: 8, weight: 0.66, size: { min: 58, max: 80 }, glyphId: "signal", strandability: 0.9, placeholder: "relic", duration: { min: 25, max: 33 }, rotation: -9, bob: 0.7, approachAngle: -3 }),
  defineDrift({ file: 9, weight: 0.42, size: { min: 66, max: 92 }, glyphId: "hollow", strandability: 0.57, placeholder: "coil", duration: { min: 27, max: 35 }, rotation: 8, bob: 1.6, approachAngle: 6 }),
  defineDrift({ file: 10, weight: 0.38, size: { min: 58, max: 82 }, glyphId: "signal", strandability: 0.68, placeholder: "shard", duration: { min: 24, max: 32 }, rotation: 22, bob: 1.25, approachAngle: -7 }),
  defineDrift({ file: 11, weight: 0.82, size: { min: 63, max: 88 }, glyphId: "tide", strandability: 0.84, placeholder: "vessel", duration: { min: 21, max: 29 }, rotation: -8, bob: 0.85, approachAngle: 3 }),
  defineDrift({ file: 12, weight: 0.48, size: { min: 68, max: 94 }, glyphId: "hollow", strandability: 0.92, placeholder: "relic", duration: { min: 26, max: 34 }, rotation: 7, bob: 0.65, approachAngle: -4 }),
  defineDrift({ file: 13, weight: 0.57, size: { min: 51, max: 73 }, glyphId: "fold", strandability: 0.75, placeholder: "vessel", duration: { min: 24, max: 31 }, rotation: 16, bob: 1.2, approachAngle: 5 }),
  defineDrift({ file: 14, weight: 1, size: { min: 72, max: 98 }, glyphId: "signal", strandability: 0.95, placeholder: "relic", duration: { min: 20, max: 28 }, rotation: -12, bob: 0.7, approachAngle: -6 }),
  defineDrift({ file: 15, weight: 0.4, size: { min: 60, max: 82 }, glyphId: "hollow", strandability: 0.78, placeholder: "coil", duration: { min: 27, max: 35 }, rotation: 9, bob: 1.05, approachAngle: 4 }),
  defineDrift({ file: 16, weight: 0.62, size: { min: 56, max: 78 }, glyphId: "fold", strandability: 0.81, placeholder: "shard", duration: { min: 22, max: 30 }, rotation: -15, bob: 0.8, approachAngle: -5 }),
  defineDrift({ file: 17, weight: 0.44, size: { min: 69, max: 94 }, glyphId: "signal", strandability: 0.67, placeholder: "shard", duration: { min: 25, max: 33 }, rotation: 18, bob: 1.15, approachAngle: 7 }),
  defineDrift({ file: 18, weight: 0.86, size: { min: 58, max: 80 }, glyphId: "tide", strandability: 0.93, placeholder: "relic", duration: { min: 21, max: 28 }, rotation: -6, bob: 0.6, approachAngle: -2 }),
  defineDrift({ file: 19, weight: 0.36, size: { min: 63, max: 88 }, glyphId: "fold", strandability: 0.69, placeholder: "shard", duration: { min: 26, max: 34 }, rotation: 13, bob: 1.3, approachAngle: 5 }),
  defineDrift({ file: 20, weight: 0.45, size: { min: 59, max: 83 }, glyphId: "hollow", strandability: 0.76, placeholder: "coil", duration: { min: 27, max: 35 }, rotation: -10, bob: 1.15, approachAngle: -4 }),
  defineDrift({ file: 21, weight: 0.52, size: { min: 67, max: 92 }, glyphId: "signal", strandability: 0.88, placeholder: "vessel", duration: { min: 23, max: 31 }, rotation: 11, bob: 0.9, approachAngle: 6 }),
  defineDrift({ file: 22, weight: 0.74, size: { min: 58, max: 82 }, glyphId: "tide", strandability: 0.94, placeholder: "coil", duration: { min: 22, max: 29 }, rotation: -18, bob: 0.65, approachAngle: -5 }),
  defineDrift({ file: 23, weight: 0.49, size: { min: 68, max: 94 }, glyphId: "hollow", strandability: 0.85, placeholder: "relic", duration: { min: 24, max: 32 }, rotation: 14, bob: 0.85, approachAngle: 4 }),
  defineDrift({ file: 24, weight: 0.68, size: { min: 58, max: 82 }, glyphId: "fold", strandability: 0.73, placeholder: "vessel", duration: { min: 25, max: 33 }, rotation: -9, bob: 1.25, approachAngle: -6 }),
  defineDrift({ file: 25, weight: 0.34, size: { min: 70, max: 96 }, glyphId: "signal", strandability: 0.82, placeholder: "relic", duration: { min: 28, max: 36 }, rotation: 19, bob: 1.05, approachAngle: 7 }),
];
