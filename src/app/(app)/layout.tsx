import { BottomNav } from "@/src/components/ui/BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h flex p-4 justify-center items-center md:p-4">
      <div className="w-full min-h-full max-w-115 p-4 mb-15 bg-paper  overflow-y-auto rounded-lg shadow-[0px_1px_14px_0px_rgba(0,0,0,0.2)]">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
