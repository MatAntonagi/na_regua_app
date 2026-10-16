"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { navItems } from "@/src/constants/navItems";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 flex justify-around bg-ink py-4 rounded-t-2xl">
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
          >
            <item.Icon
              size={24}
              className={isActive ? "text-paper" : "text-paper/60"}
            />
          </Link>
        );
      })}
    </nav>
  );
}
