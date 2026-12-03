"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { SearchIcon } from "@/components/ui/icon";
import { menuHref, menuParams, readMenuFilters } from "@/lib/route";

/** search on Enter, next/form goes to /?search=… */
export function SearchBox() {
  const { search, ...filters } = readMenuFilters(useSearchParams());

  return (
    <Form action={menuHref()} role="search" className="relative">
      {/* key resets input on URL change, e.g. logo click */}
      <SearchInput key={search} defaultValue={search} />

      {/* keep other filters on new search */}
      {[...menuParams(filters)].map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
    </Form>
  );
}

/** prerendered, before query is known */
export function SearchBoxFallback() {
  return (
    <Form action={menuHref()} role="search" className="relative">
      <SearchInput />
    </Form>
  );
}

function SearchInput(props: ComponentProps<"input">) {
  return (
    <>
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input
        type="search"
        name="search"
        placeholder="Search the menu"
        aria-label="Search the menu"
        className="w-full rounded-full border border-border bg-surface py-2 pl-10 pr-4 text-sm placeholder:text-muted"
        {...props}
      />
    </>
  );
}
