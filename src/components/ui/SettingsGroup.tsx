import { Card } from "./Card";

interface SettingsGroupProps {
  label: string;
  children: React.ReactNode;
}

export function SettingsGroup({ label, children }: SettingsGroupProps) {
  return (
    <section className="mb-5.5">
      <h2 className="text-h6 font-bold uppercase tracking-label text-muted mb-2.5">{label}</h2>
      <Card variant="light" className="p-0 overflow-hidden divide-y divide-border">{children}</Card>
    </section>
  )
}