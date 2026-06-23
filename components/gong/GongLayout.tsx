import Link from "next/link";
import "./gong.css";

export function GongLayout({
  title,
  subtitle,
  children,
  backHref = "/gong",
  embedded = false,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  backHref?: string;
  /** 嵌套在 demo layout 内时使用，省略外层主题壳与返回链接 */
  embedded?: boolean;
}) {
  if (embedded) {
    return (
      <main className="mx-8 my-6">
        <div className="mb-6">
          <h2 className="text-lg font-medium">{title}</h2>
          {subtitle && <p className="mt-1 text-[13px] text-[var(--gong-text3)]">{subtitle}</p>}
        </div>
        {children}
      </main>
    );
  }

  return (
    <div className="gong-theme">
      <header className="flex items-baseline gap-4 border-b border-[var(--gong-border)] bg-[var(--gong-bg)] px-8 py-4">
        <Link href={backHref} className="text-sm text-[var(--gong-text3)] hover:text-[var(--gong-text)]">
          ← 返回
        </Link>
        <h1 className="text-xl font-medium">{title}</h1>
        {subtitle && <span className="text-[13px] text-[var(--gong-text3)]">{subtitle}</span>}
      </header>
      <main className="mx-8 my-6">{children}</main>
    </div>
  );
}

export function RuleBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 rounded-[10px] border-l-[3px] border-[var(--gong-accent)] bg-[var(--gong-bg2)] px-4 py-3 text-[13.5px] text-[var(--gong-text2)]">
      {children}
    </div>
  );
}

export function PuzzleCard({ title, children, highlight }: { title: string; children: React.ReactNode; highlight?: boolean }) {
  return (
    <div
      className={`rounded-[14px] border border-[var(--gong-border)] p-5 ${
        highlight ? "bg-[var(--gong-accent-l)]" : "bg-[var(--gong-bg2)]"
      }`}
    >
      <h3
        className={`mb-3 text-sm font-medium ${highlight ? "text-[var(--gong-accent)]" : "text-[var(--gong-text2)]"}`}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}
