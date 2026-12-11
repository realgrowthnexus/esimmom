/**
 * Branded hero background: solid plum, a dotted world map, and (on the home page) mint flight
 * routes drawn from London to popular destinations. Decorative only; motion stops under
 * prefers-reduced-motion (see globals.css). Map dots: public/world-dots.svg (generated once
 * with the MIT `dotted-map` package, height 60, diagonal grid; pins below use the same grid).
 */

const VIEW = { w: 119.5, h: 59.9 };
const LONDON: [number, number] = [59, 14.72];
const DESTINATIONS: [number, number][] = [
  [33.5, 20.78], // New York
  [58.5, 20.78], // Spain
  [68, 21.65], // Greece
  [71, 25.11], // Egypt
  [79, 26.85], // Dubai
  [95.5, 31.18], // Thailand
  [108.5, 22.52], // Japan
  [100, 38.97], // Bali
  [18, 23.38], // Los Angeles
  [66.5, 48.5], // Cape Town
];

function arc([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2;
  const cy = Math.min(y1, y2) - dist * 0.32;
  return `M${x1} ${y1}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2} ${y2}`;
}

export function HeroBackdrop({ routes = false }: { routes?: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-plum-800"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative static SVG, no optimisation needed */}
      <img
        src="/world-dots.svg"
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${routes ? "opacity-[0.17]" : "opacity-[0.12]"}`}
      />
      {routes && (
        <svg
          viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
          preserveAspectRatio="xMidYMid slice"
          className="route-mask absolute inset-0 h-full w-full"
        >
          {DESTINATIONS.map((d, i) => {
            const path = arc(LONDON, d);
            return (
              <g key={i} style={{ ["--i" as string]: i }}>
                <path
                  d={path}
                  pathLength={1}
                  className="route-line"
                  fill="none"
                  stroke="#5ee6c9"
                  strokeWidth={0.12}
                  strokeLinecap="round"
                />
                <circle
                  cx={d[0]}
                  cy={d[1]}
                  r={0.45}
                  className="route-pin"
                  fill="#5ee6c9"
                />
                <circle r={0.28} className="route-plane" fill="#fff">
                  <animateMotion
                    dur={`${5 + (i % 4)}s`}
                    begin={`${i * 0.7}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                </circle>
              </g>
            );
          })}
          <circle cx={LONDON[0]} cy={LONDON[1]} r={0.6} fill="#fff" />
          <circle
            cx={LONDON[0]}
            cy={LONDON[1]}
            r={0.6}
            className="route-home"
            fill="none"
            stroke="#fff"
            strokeWidth={0.09}
          />
        </svg>
      )}
    </div>
  );
}
