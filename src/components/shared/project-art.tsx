import Image from "next/image";
import type { Locale, Project } from "@/types/portfolio";

function Car() {
  return (
    <g transform="translate(3 0)" strokeLinejoin="round">
      <path fill="currentColor" fillOpacity=".22" d="M26 164 225 146 356 165 143 200Z" />
      {[94, 286].map((x) => (
        <g key={x} transform={"translate(" + x + " 151)"}>
          <circle r="34" fill="#111126" strokeWidth="3" />
          <circle r="25" strokeWidth="1.2" />
          <circle r="16" fill="currentColor" fillOpacity=".22" />
          <circle r="6" fill="currentColor" />
          {[0, 45, 90, 135].map((a) => (
            <path key={a} transform={"rotate(" + a + ")"} d="M0 -8V-21M0 8V21" strokeWidth="2.7" />
          ))}
        </g>
      ))}
      <path
        d="M53 153H28L27 135 40 126 46 92 61 86 113 48Q124 41 174 43L207 44Q220 45 235 57L282 91 339 108 351 125 346 153H326C326 96 246 96 246 153H134C134 96 53 96 53 153Z"
        fill="currentColor"
        fillOpacity=".25"
        strokeWidth="3.5"
      />
      <path
        d="M68 90 119 54Q126 49 176 51L205 52Q217 52 228 61L269 91Z"
        fill="#111129"
        fillOpacity=".7"
      />
      <path
        d="M157 51 153 91M166 51 163 91M174 91 175 146M74 101H314M47 115 63 108H44M308 111 339 116 345 128H328Z"
        strokeWidth="3"
      />
      <path
        d="M103 109H117M184 109H198M147 145H234M332 143H346"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

function Book() {
  return (
    <g strokeLinejoin="round">
      {[false, true].map((reverse) => (
        <g key={String(reverse)} transform={reverse ? "translate(380 0) scale(-1 1)" : undefined}>
          <path
            d="M190 189 59 151V58L190 95Z"
            fill="currentColor"
            fillOpacity=".16"
            strokeWidth="3"
          />
          <path d="M190 173 76 140V37L190 71Z" fill="#083434" strokeWidth="3" />
          <path d="M91 63 173 87M91 78 173 102M91 93 150 110" strokeWidth="4" />
          <path
            d="M190 173Q148 117 94 107L109 32Q170 38 190 71Z"
            fill="currentColor"
            fillOpacity=".15"
          />
        </g>
      ))}
    </g>
  );
}
function Planner({ task }: { task: boolean }) {
  return (
    <g transform="translate(190 110) skewY(-9)" strokeLinejoin="round" strokeWidth="3">
      <rect
        x="-83"
        y="-62"
        width="185"
        height="143"
        rx="15"
        fill="currentColor"
        fillOpacity=".15"
      />
      <rect x="-99" y="-78" width="185" height="143" rx="15" fill={task ? "#11304c" : "#492329"} />
      {task ? (
        [-45, -7, 31].map((y) => (
          <g key={y} transform={"translate(0 " + y + ")"}>
            <rect x="-74" y="-10" width="20" height="20" rx="4" />
            <path d="M-34 -5H57M-34 6H15" strokeLinecap="round" strokeWidth="4" />
            {y < 0 && <path d="M-72 -4 -62 5 -49 -15" />}
          </g>
        ))
      ) : (
        <>
          <path d="M-99 -39H86M-52 -89V-63M39 -89V-63" strokeWidth="6" strokeLinecap="round" />
          {[-13, 14, 41].map((y) =>
            [-66, -36, -6, 24, 54].map((x) => (
              <rect
                key={x + "-" + y}
                x={x - 7}
                y={y - 6}
                width="14"
                height="12"
                rx="2"
                fill={x === 24 && y === 14 ? "currentColor" : "none"}
                strokeWidth="2"
              />
            )),
          )}
        </>
      )}
    </g>
  );
}

export function ProjectArt({
  project,
  locale,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  priority?: boolean;
}) {
  const { cover, artwork } = project;
  return (
    <div className="project-art" data-art={artwork || "generic"}>
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt[locale]}
          fill
          preload={priority}
          sizes={priority ? "(min-width:1200px) 1200px, 100vw" : "(min-width:768px) 45vw, 95vw"}
          className="object-cover"
        />
      ) : (
        <svg viewBox="0 0 380 220" fill="none" stroke="currentColor" aria-hidden="true">
          <g opacity=".26" strokeWidth=".8">
            <circle cx="190" cy="110" r="103" strokeDasharray="3 5" />
            <circle cx="190" cy="110" r="83" />
            <path d="M0 110H380M190 0V220M10 186H370M10 34H370" />
          </g>
          {artwork === "fleet" ? (
            <Car />
          ) : artwork === "admission" ? (
            <Book />
          ) : artwork === "meeting" || artwork === "task" ? (
            <Planner task={artwork === "task"} />
          ) : (
            <path
              d="M150 65 100 110 150 155M230 65 280 110 230 155M210 43 170 178"
              strokeWidth="9"
            />
          )}
        </svg>
      )}
    </div>
  );
}
