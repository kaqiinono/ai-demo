import Link from "next/link";
import { DemoNav } from "@/components/gong/DemoNav";
import "@/components/gong/gong.css";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="gong-theme min-h-screen">
      <header className="border-b border-[var(--gong-border)] bg-[var(--gong-bg)] px-8 py-4">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <Link href="/" className="text-sm text-[var(--gong-text3)] hover:text-[var(--gong-text)]">
            首页
          </Link>
          <span className="text-[var(--gong-text3)]">/</span>
          <Link href="/gong" className="text-sm text-[var(--gong-text3)] hover:text-[var(--gong-text)]">
            练习页
          </Link>
          <span className="text-[var(--gong-text3)]">/</span>
          <span className="text-sm font-medium text-[var(--gong-text)]">组件 Demo</span>
        </div>
        <h1 className="mt-2 text-xl font-medium">宫格组件 Demo</h1>
        <p className="mt-1 text-[13px] text-[var(--gong-text3)]">
          九种宫格玩法的独立演示，展示组件 props 与交互行为
        </p>
      </header>
      <DemoNav />
      {children}
    </div>
  );
}
