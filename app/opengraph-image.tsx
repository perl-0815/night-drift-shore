import { ImageResponse } from "next/og";

export const alt = "A solitary object on a moonlit night shore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#02050a" />
            <stop offset="1" stopColor="#0b1821" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#07141e" />
            <stop offset="1" stopColor="#10242b" />
          </linearGradient>
          <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#171b1b" />
            <stop offset="1" stopColor="#090a0a" />
          </linearGradient>
          <radialGradient id="moonGlow">
            <stop offset="0" stopColor="#d7dfe0" stopOpacity=".7" />
            <stop offset=".15" stopColor="#aab9bd" stopOpacity=".2" />
            <stop offset="1" stopColor="#829da5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="330" fill="url(#sky)" />
        <circle cx="894" cy="105" r="93" fill="url(#moonGlow)" />
        <circle cx="894" cy="105" r="22" fill="#aebabe" opacity=".65" />
        <rect y="314" width="1200" height="190" fill="url(#sea)" />
        <path d="M851 337c26-4 58-4 86 1" fill="none" stroke="#aababc" strokeWidth="4" opacity=".16" />
        <path d="M825 354c45-6 98-5 142 1" fill="none" stroke="#9aadb0" strokeWidth="5" opacity=".12" />
        <path d="M794 375c69-7 139-5 198 3" fill="none" stroke="#8fa4a8" strokeWidth="6" opacity=".09" />
        <path d="M0 385c150-24 226 20 357 0 142-22 213-25 353 0 150 27 298-35 490 0v41H0Z" fill="#102832" opacity=".92" />
        <path d="M0 401c125-18 237 19 359-1 142-23 242-17 354 3 155 27 320-29 487-2" fill="none" stroke="#81969b" strokeWidth="5" opacity=".46" />
        <path d="M0 436c157-14 250 19 392 2 139-17 224-14 344 5 144 23 294-24 464-5v192H0Z" fill="url(#sand)" />
        <path d="M0 447c172-15 246 19 391 4 144-15 229-15 350 4 146 22 287-22 459-7" fill="none" stroke="#92a3a5" strokeWidth="7" opacity=".4" />
        <ellipse cx="676" cy="527" rx="48" ry="13" fill="#000" opacity=".52" />
        <path d="m652 477 45 13 13 37-36 32-49-17-8-39Z" fill="#a8b2b3" opacity=".78" />
        <path d="m652 477 22 35 36-22m-36 22v47m-57-56 57 9 36 15" fill="none" stroke="#303e42" strokeWidth="5" opacity=".78" />
        <circle cx="674" cy="512" r="10" fill="#182327" />
        <rect width="1200" height="630" fill="none" stroke="#000" strokeWidth="70" opacity=".28" />
      </svg>
    ),
    size,
  );
}
