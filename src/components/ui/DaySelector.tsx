import { cn } from "@/src/lib/utils";
import type { CalendarDay } from "@/src/lib/format";
interface DaySelectorProps {
  days: CalendarDay[];
  selected: string;
  onSelect: (key: string) => void;
}

export function DaySelector({ days, selected, onSelect }: DaySelectorProps) {
  return (
    <div className="flex p-1 gap-2 overflow-x-auto mb-5.5">
      {days.map((item) => {
        const isSelected = selected === item.key;

        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={isSelected}
            aria-label={`${item.weekday} dia ${item.day}`}
            onClick={() => onSelect(item.key)}
            className={cn(
              "w-13 shrink-0 py-2.5 rounded-xl text-center transition focus-visible:outline-2 focus-visible:outline-ink hover:cursor-pointer hover:outline-2 hover:outline-ink",
              isSelected ? "bg-ink" : "bg-surface",
            )}
          >
            <p
              className={cn(
                "text-[10px] mb-1",
                isSelected ? "text-paper/60" : "text-muted",
              )}
            >
              {item.weekday.at(0)?.toUpperCase() + item.weekday.slice(1, 3)}
            </p>
            <p
              className={cn(
                "text-body font-bold",
                isSelected ? "text-paper" : "text-ink",
              )}
            >
              {item.day}
            </p>
          </button>
        );
      })}
    </div>
  );
}
