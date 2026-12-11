import type { StockPhoto } from "@/lib/catalog/photos";
import { Breadcrumbs } from "./Breadcrumbs";
import { Photo } from "./Photo";
import { PhotoCredit } from "./PhotoCredit";

/** Shared layout for info and legal pages. Pass a photo for a photographic header. */
export function InfoPage({
  title,
  path,
  intro,
  photo,
  children,
}: {
  title: string;
  path: string;
  intro?: string;
  photo?: StockPhoto;
  children: React.ReactNode;
}) {
  const crumbs = [{ name: "Home", path: "/" }, { name: title, path }];
  return (
    <>
      {photo ? (
        <section className="relative isolate overflow-hidden bg-plum-950 text-white">
          <div className="absolute inset-0 -z-10">
            <Photo photo={photo} sizes="100vw" priority className="opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-plum-950 via-plum-950/80 to-plum-900/20" />
          </div>
          <div className="container-page max-w-3xl py-14 sm:py-20">
            <Breadcrumbs light items={crumbs} />
            <h1 className="hero-in mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
            {intro && (
              <p className="hero-in mt-4 text-lg leading-8 text-plum-100" style={{ ["--i" as string]: 1 }}>
                {intro}
              </p>
            )}
            <PhotoCredit photo={photo} className="mt-8 block text-white/50" />
          </div>
        </section>
      ) : (
        <div className="border-b border-line bg-white">
          <div className="container-page max-w-3xl py-10 sm:py-14">
            <Breadcrumbs items={crumbs} />
            <h1 className="hero-in mt-5 font-display text-4xl font-extrabold tracking-tight text-plum-900 sm:text-5xl">{title}</h1>
            {intro && (
              <p className="hero-in mt-4 text-lg leading-8 text-muted" style={{ ["--i" as string]: 1 }}>
                {intro}
              </p>
            )}
          </div>
        </div>
      )}
      <div className="container-page max-w-3xl py-10">
        <div className="prose-page">{children}</div>
      </div>
    </>
  );
}
