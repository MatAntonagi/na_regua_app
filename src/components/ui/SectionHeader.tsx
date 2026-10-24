import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeader({
  title,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-3.5">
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
