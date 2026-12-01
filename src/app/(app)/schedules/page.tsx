"use client";

import { FreeSlot } from "@/src/components/ui/FreeSlot";
import { AppointmentRow } from "@/src/components/ui/AppointmentRow";
import { DaySelector } from "@/src/components/ui/DaySelector";
import { PageHeader } from "@/src/components/ui/PageHeader";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { getNextDays } from "@/src/lib/format";

const dadosProvisorios = [
  {
    id: 1,
    time: "09:00",
    appointment: { id: 7, name: "Leo Messi", service: "Corte - 60 min" },
  },
  { id: 2, time: "10:00" },
  {
    id: 3,
    time: "11:00",
    appointment: { id: 77, name: "Dybala", service: "Corte - 60 min" },
  },
];
export default function SchedulePage() {
  const days = getNextDays(7);
  const [selected, setSelected] = useState(days[0].key);

  return (
    <div>
      <PageHeader
        title="Agenda"
        action={
          <button
            type="button"
            aria-label="Agendar"
            className="w-10 h-10 shrink-0 rounded-full bg-ink flex items-center justify-center cursor-pointer"
          >
            <IconPlus size={18} className="text-paper" />
          </button>
        }
      />
      <DaySelector days={days} selected={selected} onSelect={setSelected} />
      <div className="flex flex-col gap-2 w-full">
        {dadosProvisorios.map((slot) => {
          return (
            <div key={slot.id} className="w-full flex gap-3 items-stretch">
              <p className="w-10 shrink-0 text-secondary text-muted pt-5">
                {slot.time}
              </p>
              {slot.appointment ? (
                <AppointmentRow
                  className="flex-1"
                  name={slot.appointment.name}
                  service={slot.appointment.service}
                  isNext={false}
                />
              ) : (
                <FreeSlot
                  onClick={() => console.log("novo agendamento às", slot.time)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
