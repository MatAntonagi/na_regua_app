import { BottomNav } from "@/src/components/ui/BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="max-w-120 mx-auto p-6 pb-24">{children}</div>
      <BottomNav />
    </>
  );
}
