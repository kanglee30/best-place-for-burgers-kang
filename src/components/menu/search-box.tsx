"use client";

import Form from "next/form";
import { usePathname, useSearchParams } from "next/navigation";
import { useState, type ComponentProps, type FormEvent } from "react";
import { SearchIcon } from "@/components/ui/icons";
import { menuHref, readMenuFilters } from "@/lib/routes";

/** menu: filters as you type, other pages: Enter goes to /?search=... */
export function SearchBox() {
  const onMenu = usePathname() === menuHref();
  const { search, ...filters } = readMenuFilters(useSearchParams());

  // also follows the URL, e.g. logo click clears it
  const [value, setValue] = useState(search);
  const [urlSearch, setUrlSearch] = useState(search);
  if (search !== urlSearch) {
    setUrlSearch(search);
    setValue(search);
  }

  function handleChange(next: string) {
    setValue(next);
    if (onMenu) {
      // updates useSearchParams, no server request
      window.history.replaceState(
        null,
        "",
        menuHref({ ...filters, search: next }),
      );
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // menu is already filtered
    if (onMenu) event.preventDefault();
  }

  return (
    <Form
      action={menuHref()}
      onSubmit={handleSubmit}
      role="search"
      className="relative"
    >
      <SearchInput
        value={value}
        onChange={(event) => handleChange(event.target.value)}
      />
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
