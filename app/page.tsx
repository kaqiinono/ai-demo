export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-16 dark:from-slate-950 dark:to-slate-900">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          Next.js · App Router · PWA
        </div>

        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Pro Alone
        </h1>

        <p className="mb-8 text-slate-600 dark:text-slate-300">
          基于 React TSX、Next.js App Router 与 Tailwind CSS 构建的渐进式 Web 应用。
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard title="App Router" description="使用 Next.js 最新路由架构" />
          <FeatureCard title="Tailwind CSS" description="实用优先的原子化样式方案" />
          <FeatureCard title="TypeScript" description="类型安全的 React 开发体验" />
          <FeatureCard title="PWA" description="支持离线缓存与安装到桌面" />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            查看文档
          </a>
          <span className="inline-flex items-center rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
            运行 npm run dev 开始开发
          </span>
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <h2 className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">{title}</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
    </div>
  );
}
