import type { ReactNode } from "react";

/** scrolling text*/
export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <p className="inline-block motion-safe:animate-marquee motion-safe:pl-[100%]">
        {children}
      </p>
    </div>
  );
}
