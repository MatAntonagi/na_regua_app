import { BottomNav } from "@/src/components/ui/BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="fixed inset-x-4 top-4 bottom-10
       overflow-y-auto items-center"
    >
      <div className="w-full min-h-full max-w-115 p-4 mb-15 bg-paper rounded-lg shadow-[0px_1px_14px_0px_rgba(0,0,0,0.2)] overflow-y-auto">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
