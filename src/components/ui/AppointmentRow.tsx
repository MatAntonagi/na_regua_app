import { getInitials } from "@/src/lib/format";
import { Card } from "./Card";
import { cn } from "@/src/lib/utils";

export interface AppointmentRowProps {
  name: string;
  service: string;
  time?: string;
  isNext?: boolean;
  className?: string;
}

export function AppointmentRow({
  name,
  service,
  time,
  isNext,
  className,
}: AppointmentRowProps) {
  return (
    <Card variant="light" className={cn("flex items-center gap-3", className)}>
      <div
        className={`w-1 rounded-full self-stretch ${isNext ? "bg-accent" : "bg-border"}`}
      ></div>

      <div className="w-9.5 h-9.5 rounded-full bg-surface flex items-center justify-center shrink-0 text-secondary font-bold text-ink">
        {getInitials(name)}
      </div>
      <div className="flex-1">
        <p className="text-h5 font-bold text-ink">{name}</p>
        <p className="text-h6 text-muted ">{service}</p>
      </div>

      {time && (
        <p className="text-secondary font-bold text-ink text-right">{time}</p>
      )}
    </Card>
  );
}
