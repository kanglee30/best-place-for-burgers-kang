"use client";

import Form from "next/form";
import type { ComponentProps } from "react";
import { useMenuSearch } from "@/hooks/use_menu_search";
import { SearchIcon } from "./icons";

export function SearchBox() {
  const { value, handleChange, handleSubmit } = useMenuSearch();

  return (
    <Form action="/" role="search" onSubmit={handleSubmit} className="relative">
      <SearchInput value={value} onChange={handleChange} />
    </Form>
  );
}

export function SearchBoxFallback() {
  return (
    <Form action="/" role="search" className="relative">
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
