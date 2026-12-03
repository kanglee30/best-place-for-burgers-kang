import type { ReactNode } from "react";
import { BurgerIcon } from "@/components/ui/icons";

export function GeocitiesFooter() {
  return (
    <footer className="mx-auto hidden max-w-5xl px-4 pb-12 text-center geo:block">
      <div className="mb-8 flex justify-center gap-8">
        <BurgerIcon
          width={56}
          height={56}
          className="motion-safe:animate-wiggle"
        />
        <BurgerIcon
          width={56}
          height={56}
          className="motion-safe:animate-wiggle"
        />
        <BurgerIcon
          width={56}
          height={56}
          className="motion-safe:animate-wiggle"
        />
      </div>

      <ul className="mb-6 flex flex-wrap justify-center gap-2">
        <WebButton>y2k ready</WebButton>
        <WebButton>under construction</WebButton>
      </ul>
    </footer>
  );
}

/** the little 88x31 buttons every site had */
function WebButton({ children }: { children: ReactNode }) {
  return (
    <li className="flex h-[31px] w-[88px] items-center justify-center border-2 border-border bg-surface text-[10px] leading-none text-muted [border-style:outset]">
      {children}
    </li>
  );
}
