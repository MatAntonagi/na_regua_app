import { PageHeader } from "@/src/components/ui/PageHeader";
import { RevenueSummary } from "@/src/components/ui/RevenueSummary";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { TransactionRow } from "@/src/components/ui/TransactionRow";
import { WeeklyChart } from "@/src/components/ui/WeeklyChart";

const weekData = [
  { label: "S", value: 4000 },
  { label: "T", value: 5800 },
  { label: "Q", value: 4500 },
  { label: "Q", value: 7000 },
  { label: "S", value: 5200 },
  { label: "S", value: 8800 },
  { label: "D", value: 6400 },
];

const transactions = [
  {
    id: 1,
    title: "Corte + barba",
    subtitle: "Rafael Mendes · 14:00",
    amount: 7500,
    type: "income",
  },
  {
    id: 2,
    title: "Corte simples",
    subtitle: "Lucas Costa · 11:20",
    amount: 4500,
    type: "income",
  },
  {
    id: 3,
    title: "Compra de produtos",
    subtitle: "Fornecedor Barber Shop",
    amount: 12000,
    type: "expense",
  },
] as const;

export default function FinancePage() {
  return (
    <>
      <PageHeader title="Finanças" />
      <RevenueSummary
        total={824000}
        cuts={142}
        averageTicket={5800}
        variation={12}
      />
      <WeeklyChart data={weekData} />
      <SectionHeader title=" Últimas Transações" className="mt-4" />
      <div className="flex flex-col gap-2.5">
        {transactions.map((t) => (
          <TransactionRow
            key={t.id}
            title={t.title}
            subtitle={t.subtitle}
            amount={t.amount}
            type={t.type}
          />
        ))}
      </div>
    </>
  );
}
