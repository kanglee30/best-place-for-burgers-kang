import Link from "next/link";
import { menuHref } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="mb-2 text-3xl font-bold">Not found</h1>
      <Link href={menuHref()} className="font-semibold text-accent underline">
        Back to the menu
      </Link>
    </div>
  );
}
