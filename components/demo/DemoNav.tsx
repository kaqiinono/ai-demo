"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEMO_ITEMS } from "@/components/gong/utils/demo-nav";

export function DemoNav() {
  const pathname = usePathname();
  const isIndex = pathname === "/demo";

  return (
    <nav className="border-b border-[var(--gong-border)] bg-[var(--gong-bg)]">
      <div className="flex flex-wrap items-center gap-1 px-8 py-3">
        <Link
          href="/demo"
          className={`rounded-lg px-3 py-1.5 text-sm transition ${
            isIndex
              ? "bg-[var(--gong-accent-l)] font-medium text-[var(--gong-accent)]"
              : "text-[var(--gong-text2)] hover:bg-[var(--gong-bg2)] hover:text-[var(--gong-text)]"
          }`}
        >
          全部
        </Link>
        <span className="mx-1 text-[var(--gong-border2)]">|</span>
        {DEMO_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                active
                  ? "bg-[var(--gong-accent-l)] font-medium text-[var(--gong-accent)]"
                  : "text-[var(--gong-text2)] hover:bg-[var(--gong-bg2)] hover:text-[var(--gong-text)]"
              }`}
            >
              {item.title}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
