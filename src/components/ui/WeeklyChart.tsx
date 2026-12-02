import { cn } from "@/src/lib/utils";

interface WeeklyChartProps {
  data: {
    label: string;
    value: number;
  }[];
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  const values = data.map((item) => item.value);
  const max = Math.max(...values);
  const highlightIndex = max > 0 ? values.indexOf(max) : -1;
  const scale = max || 1;

  return (
    <div role="img" aria-label="Faturamento por dia da semana">
      <div className="flex items-end gap-2 h-15 px-1 mt-6 mb-1">
        {data.map((item, index) => {
          return (
            <div
              key={item.label + index}
              className={cn(
                "flex-1 rounded-t-md",
                index === highlightIndex ? "bg-accent" : "bg-surface",
              )}
              style={{ height: `${(item.value / scale) * 100}%` }}
            ></div>
          );
        })}
      </div>
      <div className="flex gap-2 px-1">
        {data.map((item, index) => {
          function getAlign(index: number) {
            if (index < 3) return "text-left";
            if (index > 3) return "text-right";
            return "text-center";
          }
          return (
            <span
              key={item.label + index}
              className={cn("flex-1 text-caption", getAlign(index))}
            >
              {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
