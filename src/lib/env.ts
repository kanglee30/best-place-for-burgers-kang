import "server-only";

// server config in one place: a bad value fails here with a clear message,
// not later inside a request
export const env = {
  /** menu feed, set MENU_URL to point a preview at another feed */
  menuUrl: readUrl(
    "MENU_URL",
    "https://mcd-burger-api.github.io/data/products.json",
  ),
};

function readUrl(name: string, fallback: string) {
  const value = process.env[name] || fallback;
  if (!URL.canParse(value)) {
    throw new Error(`${name} must be a URL, got "${value}"`);
  }
  return value;
}
