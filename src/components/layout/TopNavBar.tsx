"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";

export function TopNavBar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 vellum">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-headline text-sm font-semibold text-on-surface tracking-tight"
        >
          Andrew&apos;s Digital Field Journal
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-label text-xs uppercase tracking-wider pb-1 transition-colors ${
                  isActive
                    ? "border-b-2 border-secondary text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/signal"
          className="bg-secondary text-on-secondary rounded-sm px-4 py-2 text-xs font-label uppercase tracking-wider hover:opacity-90 transition-opacity"
        >
          Book a Call
        </Link>
      </nav>
    </header>
  );
}
