import { Card } from "@/src/components/ui/Card";
import { formatCurrency } from "@/src/lib/format";
import { cn } from "@/src/lib/utils";

interface RevenueSummaryProps {
  total: number;
  averageTicket: number;
  cuts: number;
  variation: number;
}

export function RevenueSummary({
  total,
  averageTicket,
  cuts,
  variation,
}: RevenueSummaryProps) {
  const variationPositive = variation >= 0;
  return (
    <Card variant="dark">
      <p className="text-caption text-paper/60 mb-1.5">Faturamento do mês</p>
      <p className="text-h1 font-bold text-paper mb-2">
        {formatCurrency(total)}
      </p>
      <div className="gap-6 flex text-h5 font-bold">
        <p className="text-paper grid items-center gap-1">
          <span className="text-paper/60 text-caption font-extralight text-tracking-label">
            Cortes
          </span>
          {cuts}
        </p>
        <p className="text-paper grid items-center gap-1">
          <span className="text-paper/60 font-extralight text-caption font-tracking-label">
            Ticket médio
          </span>
          {formatCurrency(averageTicket)}
        </p>
        <p
          className={cn(
            "text-paper grid items-center gap-1",
            variationPositive ? "text-success" : "text-danger",
          )}
        >
          <span className="text-paper/60 text-caption font-extralight text-tracking-label">
            Vs mês anterior
          </span>
          {variationPositive ? "+" : ""} {variation} %
        </p>
      </div>
    </Card>
  );
}
