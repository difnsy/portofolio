import Image from "next/image";
import { Letters } from "./brand";

// Only the initials need to be redrawn. The glass and reflections are rendered once to WebP.
export function MonogramArt() {
  return (
    <div className="plate-art relative" aria-hidden="true">
      <Image
        src="/images/profile/plates.webp"
        width={1344}
        height={1224}
        alt=""
        quality={82}
        preload
        fetchPriority="high"
        sizes="(max-width: 620px) 90vw, (max-width: 899px) 555px, (max-width: 1400px) 41vw, 555px"
      />
      <svg className="absolute inset-0" viewBox="0 0 560 510" fill="none">
        <defs>
          <linearGradient id="logo-metal" x2=".6" y2="1">
            <stop stopColor="#b8bbc9" />
            <stop offset=".47" stopColor="#fff" />
            <stop offset=".8" stopColor="#e2e3fa" />
            <stop offset="1" stopColor="#a5a8d3" />
          </linearGradient>
          <g id="engraving">
            <Letters />
          </g>
        </defs>
        <g transform="matrix(1.43 .715 -1.43 .715 242 91)">
          <use href="#engraving" transform="translate(5 5)" fill="#02030b" opacity=".5" />
          <use href="#engraving" transform="translate(3 3)" fill="#666881" />
          <use href="#engraving" transform="translate(1.5 1.5)" fill="#a5a7b9" />
          <use href="#engraving" fill="url(#logo-metal)" stroke="white" strokeWidth=".5" />
        </g>
      </svg>
    </div>
  );
}
