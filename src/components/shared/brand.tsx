import { initials } from "@/data/profile";

export function Letters() {
  if (initials !== "NA")
    return (
      <text
        x="57"
        y="56"
        fontSize={initials.length > 2 ? 65 : 69}
        fontWeight="850"
        letterSpacing="1"
        textLength={initials.length === 3 ? 108 : undefined}
        lengthAdjust="spacingAndGlyphs"
        textAnchor="middle"
        transform="skewX(-9) translate(6 0)"
      >
        {initials}
      </text>
    );
  return (
    <path
      fillRule="evenodd"
      d="M0 60 12 0H26L41 32 47 0H63L51 60H37L22 28 16 60ZM55 60 86 0H102L113 60H96L94 48H78L72 60ZM84 36H93L91 20Z"
    />
  );
}

export function Brand() {
  return (
    <svg aria-hidden="true" width="53" height="27" viewBox="0 0 134 64" fill="currentColor">
      <Letters />
      <circle cx="126" cy="53" r="7" className="fill-accent" />
    </svg>
  );
}
