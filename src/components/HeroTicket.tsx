/**
 * The home hero's signature element: an eSIM styled as a boarding pass.
 * Purely illustrative (aria-hidden); the QR pattern is decorative, not a real code.
 */

const N = 21;
function isFinder(x: number, y: number) {
  const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
  return inBox(0, 0) || inBox(N - 7, 0) || inBox(0, N - 7);
}
// Deterministic pseudo-random modules so server and client render the same.
const MODULES: { x: number; y: number }[] = [];
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    if (isFinder(x, y)) continue;
    if ((x * 31 + y * 17 + x * y * 7) % 5 < 2) MODULES.push({ x, y });
  }
}
const FINDERS = [
  [0, 0],
  [N - 7, 0],
  [0, N - 7],
];

export function HeroTicket() {
  return (
    <div aria-hidden className="ticket-in relative mx-auto w-full max-w-sm rotate-[-3deg] select-none">
      <div className="overflow-hidden rounded-[1.75rem] bg-sand text-plum-950 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
        <div className="flex items-center justify-between bg-plum-700 px-6 py-3 text-white">
          <span className="font-display text-sm font-bold">eSIM Mom</span>
          <span className="text-xs text-plum-100">Data pass</span>
        </div>

        <div className="px-6 pt-5 pb-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-display text-4xl font-extrabold tracking-tight">LHR</p>
              <p className="text-xs text-muted">London</p>
            </div>
            <svg width="64" height="24" viewBox="0 0 64 24" className="mb-4 text-plum-600">
              <path d="M2 12h52" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
              <path d="M50 6l10 6-10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="text-right">
              <p className="font-display text-4xl font-extrabold tracking-tight">CAI</p>
              <p className="text-xs text-muted">Cairo, Egypt</p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-muted">Data</dt>
              <dd className="font-bold">5 GB</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Valid</dt>
              <dd className="font-bold">7 days</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Network</dt>
              <dd className="font-bold">Vodafone</dd>
            </div>
          </dl>
        </div>

        <div className="relative h-5">
          <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-plum-950" />
          <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-plum-950" />
          <span className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-plum-100" />
        </div>

        <div className="flex items-center gap-5 px-6 pt-4 pb-6">
          <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} className="ticket-qr h-28 w-28 shrink-0 rounded-lg bg-white p-1 text-plum-950" shapeRendering="crispEdges">
            {FINDERS.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="7" height="7" fill="currentColor" style={{ ["--d" as string]: 0 }} />
                <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" style={{ ["--d" as string]: 0 }} />
                <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" style={{ ["--d" as string]: 60 }} />
              </g>
            ))}
            {MODULES.map(({ x, y }) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" style={{ ["--d" as string]: (x + y) * 18 }} />
            ))}
          </svg>
          <div>
            <p className="font-display text-lg font-bold leading-tight">Scan to install</p>
            <p className="mt-1 text-sm text-muted">Settings, Mobile data, Add eSIM.</p>
            <p className="ticket-stamp mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-mint-600 px-3 py-1 text-sm font-bold text-mint-700">
              <svg width="14" height="14" viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Ready to scan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
