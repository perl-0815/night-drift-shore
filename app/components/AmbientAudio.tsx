"use client";

import { useEffect } from "react";

const WAVE_VOLUME = 0.025;
const TAP_VOLUME = 0.11;
const WAVE_FADE_IN_MS = 6_000;

export function AmbientAudio() {
  useEffect(() => {
    let waveAudio: HTMLAudioElement | null = null;
    let tapAudio: HTMLAudioElement | null = null;
    let fadeFrame = 0;

    const fadeInWave = (startedAt: number) => {
      const updateVolume = (now: number) => {
        if (!waveAudio) return;
        const progress = Math.min((now - startedAt) / WAVE_FADE_IN_MS, 1);
        waveAudio.volume = WAVE_VOLUME * progress;
        if (progress < 1) fadeFrame = window.requestAnimationFrame(updateVolume);
      };
      fadeFrame = window.requestAnimationFrame(updateVolume);
    };

    const beginWave = () => {
      if (waveAudio) return;
      waveAudio = new Audio("/audio/wave.mp3");
      waveAudio.loop = true;
      waveAudio.volume = 0;
      waveAudio.preload = "auto";
      waveAudio.addEventListener("error", () => waveAudio?.pause(), { once: true });
      const startedAt = performance.now();
      void waveAudio.play()
        .then(() => fadeInWave(startedAt))
        .catch(() => undefined);
    };

    const playTap = () => {
      if (!tapAudio) {
        tapAudio = new Audio("/audio/tap.mp3");
        tapAudio.volume = TAP_VOLUME;
        tapAudio.preload = "auto";
        tapAudio.addEventListener("error", () => tapAudio?.pause(), { once: true });
      }
      tapAudio.currentTime = 0;
      void tapAudio.play().catch(() => undefined);
    };

    const handlePointerDown = () => {
      beginWave();
      playTap();
    };

    document.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.cancelAnimationFrame(fadeFrame);
      waveAudio?.pause();
      tapAudio?.pause();
      waveAudio = null;
      tapAudio = null;
    };
  }, []);

  return null;
}
