"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type PromoSlide = { id: string; title: string; text: string; href: string; cta: string; tone: "plum" | "mint" | "peach"; art: React.ReactNode };

const TONES = {
  plum: "bg-gradient-to-br from-plum-700 via-plum-600 to-[#8a6ee0] text-white",
  mint: "bg-gradient-to-br from-mint-600 via-mint-500 to-[#6fe3c9] text-plum-950",
  peach: "bg-gradient-to-br from-[#ff9f7a] via-[#ffb98f] to-[#ffd9a8] text-plum-950",
};

/**
 * Promo banners that move on by themselves (yesim-style). Native horizontal scroll with snap,
 * so touch swiping works; auto-advance pauses on hover, focus, hidden tabs and reduced motion.
 */
export function PromoCarousel({ slides }: { slides: PromoSlide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = (i + slides.length) % slides.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => el.removeEventListener("scroll", onScroll);
    const timer = window.setInterval(() => {
      if (paused.current || document.hidden) return;
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, 5500);
    return () => {
      window.clearInterval(timer);
      el.removeEventListener("scroll", onScroll);
    };
  }, [slides.length]);

  return (
    <div
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onFocusCapture={() => {
        paused.current = true;
      }}
      onBlurCapture={() => {
        paused.current = false;
      }}
      aria-roledescription="carousel" aria-label="Offers and tips">
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto rounded-3xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, i) => (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className={`relative flex min-h-[13rem] w-full shrink-0 snap-start items-center overflow-hidden rounded-3xl p-6 sm:min-h-[12rem] sm:p-8 ${TONES[s.tone]}`}
          >
            <div className="relative z-10 md:max-w-md">
              <h3 className="text-2xl leading-tight font-extrabold sm:text-3xl">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 opacity-90 sm:text-base">{s.text}</p>
              <Link href={s.href} className="mt-5 inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-plum-900 transition-transform duration-200 hover:-translate-y-0.5">
                {s.cta}
              </Link>
            </div>
            <div aria-hidden className="absolute top-1/2 right-6 hidden -translate-y-1/2 md:block">
              {s.art}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-[width,background-color] duration-300 ${i === index ? "w-6 bg-plum-700" : "w-2 bg-plum-100 hover:bg-plum-600/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
