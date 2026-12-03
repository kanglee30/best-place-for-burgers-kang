const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const plurals = new Intl.PluralRules("en-US");

export function formatPrice(cents: number) {
  return usd.format(cents / 100);
}

/** count with its noun: "1 item", "2 items" */
export function pluralize(count: number, one: string, other = `${one}s`) {
  return `${count} ${plurals.select(count) === "one" ? one : other}`;
}
