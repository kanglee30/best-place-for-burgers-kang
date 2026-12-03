import type { ReactNode } from "react";

type Props = {
  title?: string;
  message?: string;
  children?: ReactNode;
};

export function EmptyState({ title, message, children }: Props) {
  return (
    <div className="py-16 text-center">
      {title && <h1 className="mb-2 text-3xl font-bold">{title}</h1>}
      {message && <p className="mb-4 text-muted">{message}</p>}
      {children}
    </div>
  );
}
