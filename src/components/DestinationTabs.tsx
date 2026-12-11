"use client";

import { useId, useRef, useState } from "react";

export type DestinationTab = { id: string; label: string; content: React.ReactNode };

/**
 * Accessible tabs for destination lists. Every panel is rendered in the HTML
 * (inactive ones are `hidden`), so all destination links stay crawlable.
 */
export function DestinationTabs({ tabs }: { tabs: DestinationTab[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Destinations" className="inline-flex gap-1 rounded-full bg-canvas p-1">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${base}-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") focusTab(i + 1);
              if (e.key === "ArrowLeft") focusTab(i - 1);
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 sm:px-5 sm:text-base ${
              i === active ? "bg-white text-plum-900 shadow-[0_1px_3px_rgb(29_21_48/0.12)]" : "text-muted hover:text-plum-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          id={`${base}-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={i !== active}
          className="mt-6"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
