import { AppointmentRow } from "@/src/components/ui/AppointmentRow";
import { StatCard } from "@/src/components/ui/StatCard";

// Provisório para simular os agendamentos do dia, depois será substituído por uma chamada à API.
const appointments = [
  {
    id: 1,
    name: "Memphis Depay",
    service: "Corte - 45min",
    time: "14:00",
  },
  {
    id: 2,
    name: "Matheus Toledo",
    service: "Corte e Barba - 60min",
    time: "14:45",
  },
  {
    id: 7,
    name: "Cristiano Ronaldo",
    service: "Barba - 25min",
    time: "15:45",
  },
  {
    id: 3,
    name: "Yuri Alberto",
    service: "Pezinho - 15min",
    time: "15:45",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-3 mb-1.5">
        <StatCard label="Cortes Hoje" value={7} />
        <StatCard label="Faturado Hoje" value={200} />
        <StatCard label="Vagas Livres" value={4} variant="dark" />
      </div>
      {appointments.map((appointment) => (
        <AppointmentRow
          key={appointment.id}
          name={appointment.name}
          service={appointment.service}
          time={appointment.time}
          isNext={appointment.id === 1}
        />
      ))}
    </div>
  );
}
