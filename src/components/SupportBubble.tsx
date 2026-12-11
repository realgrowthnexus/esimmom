import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/site";

/** Floating help button, bottom right. Opens WhatsApp when a number is configured, otherwise the contact page. */
export function SupportBubble() {
  const label = "Chat with eSIM Mom support";
  const icon = (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5Z" />
      <path d="M8.5 8.5h7M8.5 11.5h4.5" />
    </svg>
  );
  const cls =
    "fixed right-3 bottom-3 z-30 grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-plum-700 text-white shadow-[0_14px_30px_-10px_rgb(63_42_120/0.7)] ring-4 ring-white transition-[translate,background-color] duration-200 hover:-translate-y-1 hover:bg-plum-800 sm:right-6 sm:bottom-6";
  return WHATSAPP_NUMBER ? (
    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" aria-label={label} title="Help on WhatsApp" className={cls}>
      {icon}
    </a>
  ) : (
    <Link href="/contact" aria-label={label} title="Get help" className={cls}>
      {icon}
    </Link>
  );
}
