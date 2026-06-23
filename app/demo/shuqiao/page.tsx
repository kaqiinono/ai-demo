import { ShuqiaoGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { shuqiaoExamples } from "@/lib/gong/puzzles";
export default function ShuqiaoDemoPage() {
  return (
    <GongLayout title="数桥组件 Demo" subtitle="ShuqiaoGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">Props：</strong>
        rows / cols 定义网格；cells 为 [行, 列, 桥数]；格子线透明，数字显示在彩色圆圈中。点击两岛间空白区域搭桥（0→1→2→0），超出岛桥数限制时清除所有连线。检查答案时验证每个岛的实际连线数与圆圈数字一致。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">基础用法</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<ShuqiaoGrid
  rows={5}
  cols={5}
  cells={[
    [1, 1, 2],  // 第1行第1列，需要2座桥
    [1, 3, 3],
    // ...
  ]}
/>`}
        </pre>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
          <PuzzleCard title="例题">
            <ShuqiaoGrid {...shuqiaoExamples.example1} />
          </PuzzleCard>
          <PuzzleCard title="练一练">
            <ShuqiaoGrid {...shuqiaoExamples.example2} />
          </PuzzleCard>
        </div>
      </section>
    </GongLayout>
  );
}
