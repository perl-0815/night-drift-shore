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

/**
 * Add an image under /public/drift, then set imageAvailable to true.
 * weight controls relative appearance frequency. strandability subtly changes
 * how deeply the object is left on the wet sand.
 */
export const driftObjectConfigs: readonly DriftObjectConfig[] = [
  {
    id: "drift-01",
    imageSrc: "/drift/drift-01.webp",
    imageAvailable: false,
    weight: 1,
    size: { min: 54, max: 82 },
    glyphId: "hollow",
    strandability: 0.82,
    placeholder: "relic",
    motion: { duration: { min: 19, max: 27 }, rotation: 17, bob: 1.1, approachAngle: -4 },
  },
  {
    id: "drift-02",
    imageSrc: "/drift/drift-02.webp",
    imageAvailable: false,
    weight: 0.74,
    size: { min: 42, max: 66 },
    glyphId: "tide",
    strandability: 0.64,
    placeholder: "vessel",
    motion: { duration: { min: 23, max: 31 }, rotation: -11, bob: 1.5, approachAngle: 5 },
  },
  {
    id: "drift-03",
    imageSrc: "/drift/drift-03.webp",
    imageAvailable: false,
    weight: 0.56,
    size: { min: 50, max: 74 },
    glyphId: "fold",
    strandability: 0.71,
    placeholder: "shard",
    motion: { duration: { min: 21, max: 29 }, rotation: 8, bob: 0.8, approachAngle: -7 },
  },
  {
    id: "drift-04",
    imageSrc: "/drift/drift-04.webp",
    imageAvailable: false,
    weight: 0.35,
    size: { min: 45, max: 69 },
    glyphId: "signal",
    strandability: 0.9,
    placeholder: "coil",
    motion: { duration: { min: 26, max: 34 }, rotation: -21, bob: 1.25, approachAngle: 3 },
  },
] as const;
