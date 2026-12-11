export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="faq-item group p-5 transition-colors duration-200 open:bg-plum-50/40">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-plum-900 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="text-xl text-plum-600 transition-transform duration-300 ease-out group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-7 text-ink/90">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
