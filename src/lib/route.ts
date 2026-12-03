import type { MenuFilters } from "@/lib/menu/filter_product";

export function productHref(slug: string) {
  return `/products/${slug}`;
}

export function cartHref() {
  return "/cart";
}

// filters live in the URL, one query param per MenuFilters field
// e.g. /?search=cheese&protein=beef&caloriesUnder=800

export function menuHref(filters: MenuFilters = {}) {
  const query = menuParams(filters).toString();
  return query ? `/?${query}` : "/";
}

/** filters as query params, empty ones left out */
export function menuParams(filters: MenuFilters) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, String(value));
  }
  return params;
}

/** filters from the URL, invalid values ignored */
export function readMenuFilters(params: URLSearchParams): MenuFilters {
  const protein = params.get("protein");
  const caloriesUnder = Number(params.get("caloriesUnder"));

  return {
    search: params.get("search") ?? "",
    protein: protein === "beef" || protein === "chicken" ? protein : undefined,
    caloriesUnder: caloriesUnder > 0 ? caloriesUnder : undefined,
  };
}
