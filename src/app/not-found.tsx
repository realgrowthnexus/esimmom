import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page max-w-xl py-20 text-center">
      <h1 className="text-3xl font-extrabold text-plum-900">We couldn&apos;t find that page</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped. Try searching for your destination instead.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/esim" className="btn-primary">Browse destinations</Link>
        <Link href="/" className="btn-ghost">Home</Link>
      </div>
    </div>
  );
}
