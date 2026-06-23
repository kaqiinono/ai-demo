import { ShufangGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { shufangExamples } from "@/lib/gong/puzzles";
export default function ShufangDemoPage() {
  return (
    <GongLayout title="数方组件 Demo" subtitle="ShufangGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">交互：</strong>
        与数连相同——点击数字格选色，再点击空白格扩展区域。检查答案时按数方规则自动校验（矩形区域、面积等于数字）。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">基础用法</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<ShufangGrid
  rows={5}
  cols={5}
  cells={[[1, 2, 3], [2, 3, 2], ...]}
/>`}
        </pre>
        <PuzzleCard title="5×5 数方">
          <ShufangGrid {...shufangExamples.example1} />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
