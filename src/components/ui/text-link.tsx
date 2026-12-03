import Link from "next/link";
import type { ComponentProps } from "react";

/** underlined accent lin */
export function TextLink(
  props: Omit<ComponentProps<typeof Link>, "className">,
) {
  return <Link className="font-semibold text-accent underline" {...props} />;
}
