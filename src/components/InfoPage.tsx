import { Breadcrumbs } from "./Breadcrumbs";

export function InfoPage({ title, path, intro, children }: { title: string; path: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="container-page max-w-3xl py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
      <h1 className="mt-4 text-3xl font-extrabold text-plum-900 sm:text-4xl">{title}</h1>
      {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
      <div className="prose-page mt-6">{children}</div>
    </div>
  );
}
