import { cn } from "@/src/lib/utils";
import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeader({
  title,
  actionLabel,
  actionHref,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex justify-between items-center mb-3.5", className)}>
      <h2 className="text-h3 font-bold text-ink">{title}</h2>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="text-secondary font-bold text-accent"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
