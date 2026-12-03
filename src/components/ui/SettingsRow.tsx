import { IconChevronRight } from "@tabler/icons-react";
import Link from "next/link";
import { ComponentType } from "react";

interface SettingsRowProps {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  href?: string;
  trailing?: React.ReactNode;
}

export function SettingsRow({
  icon: Icon,
  label,
  href,
  trailing,
}: SettingsRowProps) {
  const content = (
    <>
      <Icon size={18} className="text-ink" />

      <span className="flex-1 text-body text-ink">{label}</span>

      {href ? <IconChevronRight size={16} className="text-muted" /> : trailing}
    </>
  );
  return (
    <div>
      {href ? (
        <Link
          href={href}
          className="flex items-center gap-3 p-4 hover:cursor-pointer hover:bg-surface"
        >
          {content}
        </Link>
      ) : (
        <div className="flex items-center gap-3 p-4">{content}</div>
      )}
    </div>
  );
}
