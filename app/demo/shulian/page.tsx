import { ShulianGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { shulianExamples } from "@/lib/gong/puzzles";
export default function ShulianDemoPage() {
  return (
    <GongLayout title="数连组件 Demo" subtitle="ShulianGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">Props：</strong>
        rows / cols 定义行列数；cells 为坐标数组 [行, 列, 数字]（从 1 开始）。检查答案时按数连规则自动校验（全覆盖、同色连通）。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">基础用法</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<ShulianGrid
  rows={5}
  cols={5}
  cells={[
    [1, 1, 3],
    [1, 3, 2],
    [2, 1, 1],
  ]}
/>`}
        </pre>
        <PuzzleCard title="例题 1">
          <ShulianGrid {...shulianExamples.example1} />
        </PuzzleCard>
      </section>

      <section>
        <h2 className="mb-3 text-base font-medium">自定义题目</h2>
        <PuzzleCard title="练一练">
          <ShulianGrid {...shulianExamples.example2} />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
