import { EmptyState } from "@/components/ui/empty-state";
import { TextLink } from "@/components/ui/text-link";
import { menuHref } from "@/lib/routes";

export default function NotFound() {
  return (
    <EmptyState title="Not found">
      <TextLink href={menuHref()}>Back to the menu</TextLink>
    </EmptyState>
  );
}
