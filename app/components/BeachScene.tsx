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
        <div className="moonAssembly">
          <div className="moonHalo" />
          <div className="moon">
            <span className="moonCrater moonCraterOne" />
            <span className="moonCrater moonCraterTwo" />
            <span className="moonCrater moonCraterThree" />
          </div>
          <div className="moonCloud moonCloudFar" />
          <div className="moonCloud moonCloudNear" />
        </div>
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
