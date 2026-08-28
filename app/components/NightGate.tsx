"use client";

import { useEffect, useState } from "react";
import { BeachScene } from "./BeachScene";

const isLocalNight = () => {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 5;
};

export function NightGate() {
  const [night, setNight] = useState(false);

  useEffect(() => {
    const update = () => setNight(isLocalNight());

    update();
    const interval = window.setInterval(update, 30_000);
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", update);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <main className="nightGate">{night ? <BeachScene /> : null}</main>;
}
