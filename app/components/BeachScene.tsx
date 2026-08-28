"use client";

import dynamic from "next/dynamic";
import { AmbientAudio } from "./AmbientAudio";
import { DriftField } from "./DriftField";

const Ocean = dynamic(() => import("./Ocean").then((module) => module.Ocean), {
  ssr: false,
});

export function BeachScene() {
  return (
    <section className="beachScene" aria-label="夜の浜辺">
      <div className="sky" aria-hidden="true">
        <div className="moon" />
        <div className="horizonMist" />
      </div>
      <Ocean />
      <div className="shoreSheen" aria-hidden="true" />
      <DriftField />
      <div className="atmosphere" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <AmbientAudio />
    </section>
  );
}
