/**
 * Illustrated phone screens for the "three steps" section. Decorative (aria-hidden):
 * each step's text says the same thing. The QR pattern is not a real code.
 */

const N = 21;
const finder = (x: number, y: number) => {
  const box = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
  return box(0, 0) || box(N - 7, 0) || box(0, N - 7);
};
const MODULES: [number, number][] = [];
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!finder(x, y) && (x * 31 + y * 17 + x * y * 7) % 5 < 2) MODULES.push([x, y]);

function QrArt() {
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} className="h-full w-full text-plum-950" shapeRendering="crispEdges">
      {[[0, 0], [N - 7, 0], [0, N - 7]].map(([x, y]) => (
        <g key={`${x}-${y}`} fill="currentColor">
          <rect x={x} y={y} width="7" height="7" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
      {MODULES.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div aria-hidden className="relative mx-auto h-64 w-44 select-none overflow-hidden rounded-t-[2rem] border-[6px] border-b-0 border-plum-950 bg-white px-3 pt-7">
      <span className="absolute top-2 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-plum-950" />
      {children}
    </div>
  );
}

export function PhoneMock({ variant }: { variant: "plans" | "qr" | "connected" }) {
  if (variant === "plans") {
    return (
      <Frame>
        <p className="text-[11px] font-bold text-plum-900">eSIM for Egypt</p>
        <div className="mt-2 space-y-1.5">
          {[["1 GB", "7 days", "£4.49"], ["5 GB", "7 days", "£9.99"], ["10 GB", "30 days", "£16.99"]].map(([d, v, p], i) => (
            <div key={d} className={`mock-pick mock-pick-${i} flex items-center justify-between rounded-lg bg-canvas px-2 py-1.5 text-[10px]`}>
              <span>
                <b className="block text-plum-900">{d}</b>
                <span className="text-muted">{v}</span>
              </span>
              <b className="text-plum-700">{p}</b>
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-full bg-mint-500 py-1.5 text-center text-[10px] font-bold text-plum-950">Buy now</div>
      </Frame>
    );
  }
  if (variant === "qr") {
    return (
      <Frame>
        <p className="text-center text-[11px] font-bold text-plum-900">Your eSIM is ready</p>
        <div className="relative mx-auto mt-2 h-28 w-28 overflow-hidden rounded-lg bg-white p-1 ring-1 ring-line">
          <QrArt />
          <span className="mock-scan absolute inset-x-1 top-1/2 h-0.5 rounded-full bg-mint-500 shadow-[0_0_10px_2px_rgb(24_184_154/0.6)]" />
        </div>
        <p className="mt-2 text-center text-[9px] leading-tight text-muted">Settings, Mobile data, Add eSIM, then scan.</p>
        <div className="mt-2 rounded-full bg-plum-50 py-1 text-center text-[9px] font-semibold text-plum-700">Also sent to your email</div>
      </Frame>
    );
  }
  return (
    <Frame>
      <div className="flex items-center justify-between text-[10px] font-semibold text-plum-900">
        <span>09:41</span>
        <span className="flex items-end gap-0.5">
          {[3, 5, 7, 9].map((h) => (
            <span key={h} className="w-1 rounded-sm bg-plum-900" style={{ height: h }} />
          ))}
          <span className="ml-1">4G</span>
        </span>
      </div>
      <div className="mt-4 rounded-xl bg-mint-50 p-2.5">
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-mint-700">
          <span className="mock-pulse h-2 w-2 rounded-full bg-mint-500" />
          Connected
        </p>
        <p className="mt-0.5 text-[10px] text-muted">Travel eSIM, Vodafone EG</p>
      </div>
      <div className="mt-2 rounded-xl bg-canvas p-2.5 text-[10px]">
        <p className="font-semibold text-plum-900">UK SIM</p>
        <p className="text-muted">Calls and texts on</p>
      </div>
      <div className="mt-2 rounded-xl bg-canvas p-2.5 text-[10px]">
        <p className="font-semibold text-plum-900">Data left</p>
        <div className="mt-1 h-1.5 rounded-full bg-plum-100">
          <div className="mock-fill h-full w-4/5 rounded-full bg-plum-600" />
        </div>
      </div>
    </Frame>
  );
}
