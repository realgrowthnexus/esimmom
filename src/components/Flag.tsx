import Image from "next/image";

export function Flag({ code, size = 32, className = "" }: { code: string; size?: number; className?: string }) {
  return (
    <Image
      src={`/flags/${code}.svg`}
      alt=""
      width={size}
      height={Math.round((size * 3) / 4)}
      className={`shrink-0 rounded-[3px] object-cover ring-1 ring-black/10 ${className}`}
      unoptimized
    />
  );
}
