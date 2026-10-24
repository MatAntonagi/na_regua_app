interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, action, eyebrow }: PageHeaderProps) {
  return (
    <header className="flex justify-between items-start mb-5">
      <div>
        {eyebrow && <p className="text-caption text-muted">{eyebrow}</p>}
        <h1 className="text-h1 font-bold text-ink tracking-tight">{title}</h1>
      </div>
      {action}
    </header>
  );
}
