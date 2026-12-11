import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight" aria-label="eSIM Mom home">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 3h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill={light ? "#fff" : "#3F2A78"} />
        <rect x="11" y="13" width="10" height="10" rx="2" fill="#18B89A" />
        <path d="M14 16h4M14 19h4" stroke={light ? "#3F2A78" : "#fff"} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className={light ? "text-white" : "text-plum-900"}>
        eSIM <span className={light ? "text-mint-300" : "text-mint-600"}>Mom</span>
      </span>
    </Link>
  );
}
