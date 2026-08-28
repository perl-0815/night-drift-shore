import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "A glass bottle rests on a moonlit night shore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const driftImageData = await readFile(
  join(process.cwd(), "public/drift/1.png"),
  "base64",
);
const driftImageSrc = `data:image/png;base64,${driftImageData}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#010409" />
            <stop offset=".72" stopColor="#07121c" />
            <stop offset="1" stopColor="#0b1820" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06131d" />
            <stop offset=".55" stopColor="#081a24" />
            <stop offset="1" stopColor="#10262c" />
          </linearGradient>
          <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#171b1b" />
            <stop offset=".45" stopColor="#101313" />
            <stop offset="1" stopColor="#060808" />
          </linearGradient>
          <linearGradient id="wetSheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#61777c" stopOpacity="0" />
            <stop offset=".7" stopColor="#8aa0a3" stopOpacity=".1" />
            <stop offset="1" stopColor="#70888d" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="moonGlow">
            <stop offset="0" stopColor="#d8e1e1" stopOpacity=".42" />
            <stop offset=".12" stopColor="#a9bec3" stopOpacity=".16" />
            <stop offset=".5" stopColor="#7695a0" stopOpacity=".045" />
            <stop offset="1" stopColor="#4f7582" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="moonSurface" cx="35%" cy="30%">
            <stop offset="0" stopColor="#e2e7e5" />
            <stop offset=".45" stopColor="#aebabb" />
            <stop offset=".78" stopColor="#788a90" />
            <stop offset="1" stopColor="#465b64" />
          </radialGradient>
          <linearGradient id="moonShade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#061019" stopOpacity="0" />
            <stop offset=".62" stopColor="#061019" stopOpacity=".12" />
            <stop offset="1" stopColor="#02070c" stopOpacity=".5" />
          </linearGradient>
          <radialGradient id="vignette">
            <stop offset=".55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".52" />
          </radialGradient>
          <filter id="softBlur">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        <rect width="1200" height="350" fill="url(#sky)" />
        <g fill="#a8bcc2" opacity=".17">
          <circle cx="126" cy="91" r="1.2" />
          <circle cx="253" cy="54" r=".9" />
          <circle cx="411" cy="119" r="1" />
          <circle cx="583" cy="70" r=".8" />
          <circle cx="714" cy="138" r="1.1" />
          <circle cx="1077" cy="67" r=".8" />
          <circle cx="1140" cy="167" r="1" />
        </g>

        <circle cx="956" cy="108" r="132" fill="url(#moonGlow)" />
        <circle cx="956" cy="108" r="34" fill="url(#moonSurface)" />
        <g fill="#42575f" opacity=".24">
          <ellipse cx="946" cy="98" rx="5" ry="4" />
          <ellipse cx="964" cy="119" rx="7" ry="6" />
          <ellipse cx="970" cy="91" rx="3.5" ry="3" />
          <ellipse cx="941" cy="121" rx="3" ry="2.5" />
        </g>
        <circle cx="956" cy="108" r="34" fill="url(#moonShade)" />
        <circle
          cx="956"
          cy="108"
          r="33"
          fill="none"
          stroke="#e2ebea"
          strokeWidth="1"
          opacity=".1"
        />
        <path
          d="M888 111c43-14 92-14 139 1"
          fill="none"
          stroke="#81969d"
          strokeWidth="11"
          opacity=".035"
          filter="url(#softBlur)"
        />

        <rect y="307" width="1200" height="209" fill="url(#sea)" />
        <path
          d="M0 326c142-10 226 11 362-1 142-13 256-10 372 2 149 15 296-15 466-3"
          fill="none"
          stroke="#405d68"
          strokeWidth="3"
          opacity=".12"
        />
        <path
          d="M0 356c135-15 244 15 375-2 139-18 245-14 358 4 154 23 310-22 467-5"
          fill="none"
          stroke="#536f78"
          strokeWidth="4"
          opacity=".18"
        />
        <path
          d="M0 395c153-22 241 20 375-2 145-24 244-20 366 3 154 28 303-31 459-5v52H0Z"
          fill="#0d252e"
          opacity=".88"
        />
        <path
          d="M0 408c144-18 251 19 388-1 141-21 238-17 357 4 150 26 298-27 455-7"
          fill="none"
          stroke="#80979c"
          strokeWidth="5"
          opacity=".37"
        />

        <g fill="none" strokeLinecap="round">
          <path
            d="M925 329c23-3 49-3 70 1"
            stroke="#b6c5c5"
            strokeWidth="3"
            opacity=".17"
          />
          <path
            d="M899 348c39-5 82-4 118 2"
            stroke="#a4b8ba"
            strokeWidth="4"
            opacity=".13"
          />
          <path
            d="M866 374c61-7 124-5 177 4"
            stroke="#90a8ac"
            strokeWidth="5"
            opacity=".1"
          />
          <path
            d="M828 404c88-9 175-5 245 8"
            stroke="#80999e"
            strokeWidth="6"
            opacity=".07"
          />
        </g>

        <path
          d="M0 442c157-15 251 18 394 2 142-16 229-13 349 5 144 22 291-24 457-6v187H0Z"
          fill="url(#sand)"
        />
        <path
          d="M0 448c165-14 249 18 394 4 143-14 229-14 351 5 144 22 285-22 455-8"
          fill="none"
          stroke="#9aabad"
          strokeWidth="7"
          opacity=".34"
        />
        <path
          d="M0 462c164-10 260 14 397 2 141-12 236-10 350 4 146 18 291-18 453-7"
          fill="none"
          stroke="url(#wetSheen)"
          strokeWidth="18"
          opacity=".65"
        />

        <ellipse cx="620" cy="541" rx="75" ry="15" fill="#000" opacity=".45" />
        <image
          href={driftImageSrc}
          x="548"
          y="477"
          width="152"
          height="119"
          opacity=".82"
          transform="rotate(-7 624 536)"
        />

        <rect width="1200" height="630" fill="url(#vignette)" />
      </svg>
    ),
    size,
  );
}
