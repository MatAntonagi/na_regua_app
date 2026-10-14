"use client";

import { dayList } from "@/src/constants/dayList";
import { SchedulesType, DayHours } from "@/src/hooks/useSchedules";
import DayRow from "./DayRow";

interface HoursProps {
  schedule: SchedulesType;
  updatedDay: (
    day: keyof SchedulesType,
    field: keyof DayHours,
    value: string | boolean,
  ) => void;
}

export function StepHours({ schedule, updatedDay }: HoursProps) {
  return (
    <div className="flex flex-col items-center justify-between py-3">
      {dayList.map((day) => (
        <DayRow
          key={day.key}
          day={day.key}
          label={day.label}
          active={schedule[day.key].active}
          open={schedule[day.key].open}
          closed={schedule[day.key].closed}
          onToggle={() =>
            updatedDay(day.key, "active", !schedule[day.key].active)
          }
          onChangeOpen={(value) => updatedDay(day.key, "open", value)}
          onChangeClosed={(value) => updatedDay(day.key, "closed", value)}
        />
      ))}
    </div>
  );
}
