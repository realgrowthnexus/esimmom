import { Breadcrumbs } from "./Breadcrumbs";
import { HeroBackdrop } from "./HeroBackdrop";

/** Shared layout for info and legal pages: soft header, then the text in one white panel. */
export function InfoPage({ title, path, intro, children }: { title: string; path: string; intro?: string; children: React.ReactNode }) {
  const crumbs = [{ name: "Home", path: "/" }, { name: title, path }];
  return (
    <>
      <div className="hero-shell">
        <HeroBackdrop />
        <div className="container-page max-w-3xl pt-6 pb-24 sm:pb-28">
          <Breadcrumbs light items={crumbs} />
          <h1 className="hero-in mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
          {intro && (
            <p className="hero-in mt-4 text-lg leading-8 text-plum-100" style={{ ["--i" as string]: 1 }}>
              {intro}
            </p>
          )}
        </div>
      </div>
      <div className="container-page max-w-3xl -mt-16 pb-16">
        <div className="panel prose-page [&>h2:first-child]:mt-0">{children}</div>
      </div>
    </>
  );
}
