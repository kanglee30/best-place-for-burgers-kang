import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"button">, "className"> & {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
};

/** pill button, primary is the red call to action */
export function Button({ variant = "primary", size = "md", ...props }: Props) {
  return (
    <button
      type="button"
      className={`rounded-full font-semibold geo:border-4 geo:border-border geo:[border-style:ridge] ${
        variant === "primary"
          ? "bg-accent text-accent-text transition-opacity hover:opacity-90"
          : "text-muted hover:bg-border geo:hover:bg-text geo:hover:text-bg"
      } ${size === "md" ? "px-6 py-3" : "px-4 py-2 text-sm"}`}
      {...props}
    />
  );
}
