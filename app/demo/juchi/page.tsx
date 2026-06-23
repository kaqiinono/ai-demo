import { JuchiSudokuGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { juchiExamples } from "@/lib/gong/puzzles";

export default function JuchiDemoPage() {
  return (
    <GongLayout title="锯齿数独 Demo" subtitle="JuchiSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        将数字 1~N 填入空格内，使得每行、每列及每个不规则宫（粗线框）内的数字均不重复。
        hLine 为 <code>[行, 第几根线段]</code>（横线位于第 row 行与第 row+1 行之间），vLine 为{" "}
        <code>[列, 第几根线段]</code>（竖线位于第 col 列与第 col+1 列之间）；列出的线段为宫界粗线。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">Props 示例</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<JuchiSudokuGrid
  rows={[6]}
  cells={[[1,1,6], [1,3,5], ...]}
  hLine={[[1,3], [2,1], [2,2], [2,4], [2,6], ...]}
  vLine={[[2,3], [3,1], [3,3], [3,5], [3,6], ...]}
/>`}
        </pre>
        <PuzzleCard title="6×6 锯齿数独 · 闯关 10">
          <JuchiSudokuGrid {...juchiExamples.example6x6} />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
