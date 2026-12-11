import { HeroBackdrop } from "./HeroBackdrop";
/** Loading placeholders shaped like the content they stand in for. */

function Line({ w = "100%", h = "0.875rem" }: { w?: string; h?: string }) {
  return <span className="skeleton block" style={{ width: w, height: h }} />;
}

export function CardSkeleton({ lines = 4, label = "Loading" }: { lines?: number; label?: string }) {
  return (
    <div className="card space-y-4 p-6" role="status" aria-label={label}>
      <Line w="45%" h="1.5rem" />
      {Array.from({ length: lines }).map((_, i) => (
        <Line key={i} w={`${90 - i * 12}%`} />
      ))}
      <span className="skeleton mt-2 block h-12 w-40 rounded-full!" />
    </div>
  );
}

export function FormSkeleton({ label = "Loading form" }: { label?: string }) {
  return (
    <div className="card space-y-5 p-6" role="status" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-2">
          <Line w="30%" h="0.75rem" />
          <span className="skeleton block h-12 w-full" />
        </div>
      ))}
      <span className="skeleton block h-12 w-full rounded-full!" />
    </div>
  );
}

export function OrderSkeleton() {
  return (
    <div className="card grid gap-8 p-6 sm:grid-cols-[auto_1fr]" role="status" aria-label="Loading your eSIM">
      <span className="skeleton mx-auto block h-56 w-56 rounded-2xl!" />
      <div className="space-y-4">
        <Line w="55%" h="1.75rem" />
        <Line w="80%" />
        <Line w="70%" />
        <Line w="60%" />
        <span className="skeleton block h-12 w-48 rounded-full!" />
      </div>
    </div>
  );
}

export function ListSkeleton({ rows = 3, label = "Loading" }: { rows?: number; label?: string }) {
  return (
    <ul className="space-y-3" role="status" aria-label={label}>
      {Array.from({ length: rows }).map((_, i) => (
        <li key={i} className="card flex items-center gap-4 p-5">
          <span className="skeleton block h-10 w-14" />
          <span className="flex-1 space-y-2">
            <Line w="40%" h="1rem" />
            <Line w="25%" h="0.75rem" />
          </span>
          <span className="skeleton block h-10 w-24 rounded-full!" />
        </li>
      ))}
    </ul>
  );
}

/** Full destination page placeholder: banner, then plan cards. */
export function DestinationPageSkeleton() {
  return (
    <div role="status" aria-label="Loading destination" className="hero-shell">
        <HeroBackdrop />
      <div className="container-page grid gap-6 pt-6 pb-16 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-x-8">
        <div className="space-y-5 lg:pt-12 [&_.skeleton]:bg-white/10">
          <Line w="12rem" />
          <div className="flex items-center gap-4">
            <span className="skeleton block h-14 w-14 rounded-full! sm:h-16 sm:w-16" />
            <Line w="60%" h="3rem" />
          </div>
          <Line w="95%" />
          <Line w="80%" />
          <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="skeleton block h-12 rounded-2xl!" />
            ))}
          </div>
        </div>
        <div className="panel space-y-2">
          <Line w="60%" h="1.5rem" />
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="skeleton block h-16 rounded-2xl!" />
          ))}
          <span className="skeleton mt-3 block h-36 rounded-2xl!" />
        </div>
      </div>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="container-page max-w-3xl space-y-5 py-12" role="status" aria-label="Loading guide">
      <Line w="30%" h="0.75rem" />
      <Line w="85%" h="2.75rem" />
      <Line w="60%" h="2.75rem" />
      <div className="space-y-3 pt-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <Line key={i} w={`${96 - (i % 3) * 9}%`} />
        ))}
      </div>
    </div>
  );
}
