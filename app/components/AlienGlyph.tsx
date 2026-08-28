import type { DriftObjectConfig } from "../config/driftObjects";

export function AlienGlyph({ glyphId }: { glyphId: DriftObjectConfig["glyphId"] }) {
  if (glyphId === "tide") {
    return (
      <svg viewBox="0 0 150 44" aria-hidden="true">
        <g>
          <path d="M5 29c8-19 19-21 24-8 4 11-8 20-15 12-5-6 3-12 10-8m13-13 9 9-7 7 12 8m-17-3 19-16M62 9c15 1 21 10 12 17-8 6-3 11 7 11m-16-10 15-12m11-4-5 20 16-5-9 12m19-27 12 8-9 7 13 11m-14-5 22-15" />
          <circle cx="36" cy="11" r="2.2" />
          <circle cx="90" cy="10" r="2.8" />
          <circle cx="140" cy="31" r="2.4" />
        </g>
      </svg>
    );
  }
  if (glyphId === "fold") {
    return (
      <svg viewBox="0 0 150 44" aria-hidden="true">
        <g>
          <path d="m5 31 12-21 8 15-14-2 17 13m10-26 18 7-14 8 12 11-19-4m31-21 15 12-14 14-5-18 20 9m12-18 8 8-7 10 12 9-1-19m14 14 9-22 8 17-13-2 17 12" />
          <circle cx="32" cy="16" r="2.5" />
          <circle cx="84" cy="34" r="2.2" />
          <circle cx="111" cy="9" r="2.5" />
        </g>
      </svg>
    );
  }
  if (glyphId === "signal") {
    return (
      <svg viewBox="0 0 150 44" aria-hidden="true">
        <g>
          <path d="M5 34 9 12l13 8-9 7 14 9m5-25 14 6-10 10 14 9m-19-5 19-18m12-2-5 22 18-6-9 10m20-27 11 11-8 7 12 9m-17-2 21-19m10-4 9 8-7 9 12 9" />
          <circle cx="28" cy="9" r="2.2" />
          <circle cx="59" cy="9" r="2.6" />
          <circle cx="79" cy="17" r="2.3" />
          <circle cx="134" cy="11" r="2.4" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 150 44" aria-hidden="true">
      <g>
        <path d="M5 27c0-11 9-19 18-16m7 6c5 10-4 22-15 19-8-2-8-12-1-15 6-3 11 3 8 8m17-18 8 9-6 8 12 8m-18-4 19-17m10-5 13 8-9 7 11 11m-17-3 20-19m8-2-5 21 17-6-8 11m17-25c16 2 18 12 8 18-8 5-2 10 8 8" />
        <circle cx="35" cy="10" r="2.4" />
        <circle cx="60" cy="29" r="2.8" />
        <circle cx="104" cy="12" r="2.2" />
        <circle cx="143" cy="32" r="2.5" />
      </g>
    </svg>
  );
}
