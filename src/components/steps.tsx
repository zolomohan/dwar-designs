import type { ReactNode } from "react";

/*
 * One house, drawn at the same size and place in every step, so it takes shape
 * along the street as you read. Everything in a scene stays close to the house,
 * and the view box leaves empty street on both sides. The ground is at y = 180
 * and every scene reaches up to about y = 38.
 */
const walls = "M50 180V84H95V62H142V180Z";
const door = "M62 180V146a12 12 0 0 1 24 0V180Z";
const archedWindow = "M62 122V110a12 12 0 0 1 24 0V122Z";
const windows = "M102 98H128V122H102ZM102 142H128V164H102Z";

function Tick({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" className="fill-ruby" />
      <path
        d="M-7 0.5l5 5.5 9.5-11"
        fill="none"
        strokeWidth="4"
        className="stroke-white"
      />
    </g>
  );
}

const plot = (
  <>
    <path
      d="M50 180V158M142 180V158M50 163H142"
      strokeWidth="3"
      className="stroke-text"
    />
    <path
      d="M44 40H102a8 8 0 0 1 8 8V78a8 8 0 0 1-8 8H66L52 99V86H44a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8Z"
      className="fill-ruby"
    />
    <path d="M64 74V62a9 9 0 0 1 18 0V74Z" className="fill-white" />
    <path
      d="M122 78H158a8 8 0 0 1 8 8V108a8 8 0 0 1-8 8H152V128L139 116H122a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8Z"
      className="fill-strong"
    />
    <path d="M126 92H154M126 102H145" strokeWidth="4" className="stroke-page" />
  </>
);

const ideas = (
  <>
    <g
      fill="none"
      strokeWidth="3"
      strokeDasharray="7 6"
      className="stroke-text"
    >
      <path d={walls} />
      <path d={door} />
      <path d={archedWindow} />
      <path d={windows} />
    </g>
    <circle cx="57" cy="52" r="9" className="fill-ruby" />
    <circle cx="71" cy="52" r="9" className="fill-marigold" />
    <circle cx="85" cy="52" r="9" className="fill-silver" />
    <g transform="translate(142 62) rotate(60)">
      <path d="M0 0L-7-15H7Z" className="fill-strong" />
      <path d="M-7-15H7V-40H-7Z" className="fill-marigold" />
    </g>
  </>
);

const render = (
  <>
    <circle cx="68" cy="52" r="13" className="fill-marigold" />
    <path d={walls} className="fill-ruby" />
    {/* The side of the house, shaded like the edge of the logo's door */}
    <path d="M142 62L168 78V180H142Z" className="fill-edge" />
    <path d={door} className="fill-ink" />
    <path d={archedWindow} className="fill-white" />
    <path d={windows} className="fill-white" />
  </>
);

const drawings = (
  <>
    <g fill="none" strokeWidth="2" className="stroke-strong">
      <path d={walls} />
      <path d={door} />
      <path d={archedWindow} />
      <path d={windows} />
      <path d="M115 98V122M115 142V164" />
    </g>
    <g fill="none" strokeWidth="1.5" className="stroke-accent">
      <path d="M50 44H142M50 38V50M95 38V50M142 38V50" />
      <path d="M34 84V180M28 84H40M28 132H40" />
    </g>
    <Tick x={142} y={84} />
  </>
);

const site = (
  <>
    <path
      d="M50 180V116H72V106H95V116H118V106H142V180Z"
      className="fill-ruby"
    />
    <path
      d="M50 132H142M50 148H142M50 164H142M72 116V132M118 116V132M95 132V148M118 148V164M95 164V180M130 164V180"
      strokeWidth="2"
      className="stroke-white"
    />
    <path d={door} className="fill-ink" />
    <path
      d="M38 180V54M96 106V54M154 180V54"
      strokeWidth="4"
      className="stroke-text"
    />
    <path d="M30 62H162M30 104H162" strokeWidth="6" className="stroke-marigold" />
    <Tick x={154} y={54} />
  </>
);

const steps: { title: string; scene: ReactNode }[] = [
  { title: "Getting to know you", scene: plot },
  { title: "First ideas", scene: ideas },
  { title: "Seeing it in 3D", scene: render },
  { title: "Final drawings", scene: drawings },
  { title: "On site", scene: site },
];

export function Steps() {
  return (
    <ol className="grid gap-y-10 lg:grid-cols-5">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="grid grid-cols-[9rem_1fr] items-center gap-x-6 sm:grid-cols-[13rem_1fr] lg:block"
        >
          <svg
            viewBox="-36 34 264 146"
            aria-hidden
            className="block w-full border-b-4 border-ground"
          >
            {step.scene}
          </svg>
          <h3 className="flex gap-2 text-xl leading-tight text-title lg:justify-center lg:pt-6">
            <span aria-hidden className="text-accent">
              {index + 1}
            </span>
            {step.title}
          </h3>
        </li>
      ))}
    </ol>
  );
}
