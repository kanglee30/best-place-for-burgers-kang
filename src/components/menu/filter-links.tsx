import Link from "next/link";
import type { ReactNode } from "react";
import { CALORIE_LIMIT, type MenuFilters } from "@/lib/menu/filter-products";
import { PROTEINS } from "@/lib/menu/menu-info";
import { menuHref } from "@/lib/routes";

export function FilterLinks({ filters }: { filters: MenuFilters }) {
  const lowCalOn = filters.caloriesUnder === CALORIE_LIMIT;

  // each link toggles its filter
  return (
    <nav aria-label="Filter the menu" className="mb-8 flex flex-wrap gap-2">
      {PROTEINS.map(({ protein, label }) => {
        const on = filters.protein === protein;
        return (
          <FilterLink
            key={protein}
            active={on}
            href={menuHref({ ...filters, protein: on ? undefined : protein })}
          >
            {label}
          </FilterLink>
        );
      })}
      <FilterLink
        active={lowCalOn}
        href={menuHref({
          ...filters,
          caloriesUnder: lowCalOn ? undefined : CALORIE_LIMIT,
        })}
      >
        Under {CALORIE_LIMIT} Cal
      </FilterLink>
    </nav>
  );
}

type FilterLinkProps = {
  href: string;
  active: boolean;
  children: ReactNode;
};

function FilterLink({ href, active, children }: FilterLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
        active
          ? "border-accent bg-accent text-accent-text"
          : "border-border bg-surface hover:bg-border geo:hover:bg-text geo:hover:text-bg"
      }`}
    >
      <span
        aria-hidden="true"
        className="mr-1.5 hidden -rotate-6 bg-[#f00] px-1 text-xs text-[#ff0] motion-safe:animate-blink geo:inline-block"
      >
        new!
      </span>
      {children}
    </Link>
  );
}
