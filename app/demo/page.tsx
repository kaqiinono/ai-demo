import Link from "next/link";
import { DEMO_CATEGORIES, DEMO_ITEMS, type DemoCategory } from "@/components/gong/utils/demo-nav";

const CATEGORY_ORDER: DemoCategory[] = ["paint", "bridge", "sudoku"];

export default function DemoIndexPage() {
  const grouped = CATEGORY_ORDER.map((cat) => ({
    key: cat,
    label: DEMO_CATEGORIES[cat],
    items: DEMO_ITEMS.filter((d) => d.category === cat),
  }));

  return (
    <main className="mx-8 my-6">
      <section className="mb-8 rounded-[14px] border border-[var(--gong-border)] bg-[var(--gong-bg2)] p-5">
        <h2 className="mb-2 text-base font-medium">使用说明</h2>
        <ul className="space-y-1.5 text-sm text-[var(--gong-text2)]">
          <li>
            坐标格式统一为 <code className="text-[var(--gong-text)]">[行, 列, 值]</code>，行列从 1 开始
          </li>
          <li>每个 Demo 可编辑 <strong className="font-medium text-[var(--gong-text)]">JSX 属性入参</strong>，如 <code className="text-[var(--gong-text)]">rows={'{[4]}'} cells={'{[[1,1,3]]}'}</code>，点击「应用」预览</li>
          <li>顶部导航栏可在各 Demo 之间快速切换</li>
        </ul>
      </section>

      <div className="space-y-8">
        {grouped.map(({ key, label, items }) => (
          <section key={key}>
            <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-[var(--gong-text3)]">
              {label}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
              {items.map((demo) => (
                <Link
                  key={demo.href}
                  href={demo.href}
                  className="group rounded-[14px] border border-[var(--gong-border)] bg-[var(--gong-bg)] p-5 transition hover:border-[var(--gong-accent)] hover:shadow-sm"
                >
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <h3 className="text-base font-medium text-[var(--gong-text)] group-hover:text-[var(--gong-accent)]">
                      {demo.title}
                    </h3>
                    <span className="shrink-0 rounded-md bg-[var(--gong-bg3)] px-2 py-0.5 font-mono text-[11px] text-[var(--gong-text3)]">
                      {demo.component}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-[var(--gong-text2)]">{demo.desc}</p>
                  <span className="text-sm font-medium text-[var(--gong-blue)]">进入演示 →</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
