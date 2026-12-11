import { creditLinks, type StockPhoto } from "@/lib/catalog/photos";

/** Photographer credit, as the Unsplash guidelines ask. */
export function PhotoCredit({ photo, className = "" }: { photo: StockPhoto; className?: string }) {
  const links = creditLinks(photo);
  return (
    <span className={`text-[11px] leading-none ${className}`}>
      Photo:{" "}
      <a href={links.profile} rel="noopener nofollow" target="_blank" className="underline-offset-2 hover:underline">
        {photo.by}
      </a>{" "}
      on{" "}
      <a href={links.unsplash} rel="noopener nofollow" target="_blank" className="underline-offset-2 hover:underline">
        Unsplash
      </a>
    </span>
  );
}
