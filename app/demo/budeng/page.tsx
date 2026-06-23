import { BudengSudokuGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { budengExamples } from "@/lib/gong/puzzles";

export default function BudengDemoPage() {
  return (
    <GongLayout title="不等号数独 Demo" subtitle="BudengSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">入参格式：</strong>
        rows 为 <code>[行数]</code> 或 <code>[行数, 列数]</code>，列数省略时与行数相同，如 <code>[3]</code> 表示
        3×3。hIneq / vIneq 为 <code>[行, 第几根线, 符号]</code>，cells 为 <code>[行, 列, 值]</code>。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">Props 示例</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<BudengSudokuGrid
  rows={[3]}
  hIneq={[[1, 2, '<'], [2, 2, '>']]}
  vIneq={[[1, 1, '<']]}
  cells={[[2, 1, 2]]}
/>`}
        </pre>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
          <PuzzleCard title="3×3 示例">
            <BudengSudokuGrid {...budengExamples.example3x3} />
          </PuzzleCard>
          <PuzzleCard title="4×4 练习题 1">
            <BudengSudokuGrid {...budengExamples.example1} />
          </PuzzleCard>
          <PuzzleCard title="4×4 练习题 2">
            <BudengSudokuGrid {...budengExamples.example2} />
          </PuzzleCard>
        </div>
      </section>
    </GongLayout>
  );
}
