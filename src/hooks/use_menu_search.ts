import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type ChangeEvent } from "react";

const TYPING_DELAY_MS = 300;

export function useMenuSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const urlQuery = useSearchParams().get("search") ?? "";

  const [value, setValue] = useState(urlQuery);
  const [searchedFor, setSearchedFor] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const typingTimer = useRef<number>(undefined);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    if (urlQuery !== searchedFor) {
      setValue(urlQuery);
      setSearchedFor(urlQuery);
    }
  }

  function showResultsFor(query: string) {
    const term = query.trim();
    setSearchedFor(term);

    // replace not push
    const href = term ? `/?search=${encodeURIComponent(term)}` : "/";
    router.replace(href, { scroll: false });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const query = event.currentTarget.value;
    setValue(query);

    // search as you type on the menu only
    if (pathname !== "/") return;

    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(
      () => showResultsFor(query),
      TYPING_DELAY_MS,
    );
  }

  // cleanup
  function handleSubmit() {
    window.clearTimeout(typingTimer.current);
  }

  return { value, handleChange, handleSubmit };
}
