import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export function Breadcrumbs({ items, light = false }: { items: { name: string; path: string }[]; light?: boolean }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm ${light ? "text-white/75" : "text-muted"}`}>
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden>›</span>}
              {i === items.length - 1 ? (
                <span aria-current="page" className={light ? "text-white" : "text-ink"}>{it.name}</span>
              ) : (
                <Link href={it.path} className={light ? "hover:text-white hover:underline" : "hover:text-plum-700 hover:underline"}>{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(items)} />
    </>
  );
}
