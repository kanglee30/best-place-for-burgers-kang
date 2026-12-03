import Link from "next/link";
import type { ReactNode } from "react";
import { CALORIE_LIMIT, type MenuFilters } from "@/lib/menu/filter-products";
import { menuHref } from "@/lib/routes";

export function FilterLinks({ filters }: { filters: MenuFilters }) {
  const beefOn = filters.protein === "beef";
  const chickenOn = filters.protein === "chicken";
  const lowCalOn = filters.caloriesUnder === CALORIE_LIMIT;

  // each link toggles its filter
  return (
    <nav aria-label="Filter the menu" className="mb-8 flex flex-wrap gap-2">
      <FilterLink
        active={beefOn}
        href={menuHref({ ...filters, protein: beefOn ? undefined : "beef" })}
      >
        Beef
      </FilterLink>
      <FilterLink
        active={chickenOn}
        href={menuHref({
          ...filters,
          protein: chickenOn ? undefined : "chicken",
        })}
      >
        Chicken
      </FilterLink>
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
          : "border-border bg-surface hover:bg-border"
      }`}
    >
      {children}
    </Link>
  );
}
