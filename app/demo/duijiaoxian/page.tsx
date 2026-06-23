import { DuijiaoxianSudokuGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { duijiaoxianExamples } from "@/lib/gong/puzzles";

export default function DuijiaoxianDemoPage() {
  return (
    <GongLayout title="对角线数独 Demo" subtitle="DuijiaoxianSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        将数字 1~N 填入空格内，使得每行、每列、每宫及两条主对角线上的数字均不重复。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">Props 示例</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<DuijiaoxianSudokuGrid
  rows={[6]}
  cells={[[1,2,5], [2,4,5], [3,2,1], [3,6,2], [4,1,4], [4,6,1], [5,5,2], [6,3,4], [6,4,1], [6,5,6]]}
/>`}
        </pre>
        <PuzzleCard title="6×6 对角线数独">
          <DuijiaoxianSudokuGrid {...duijiaoxianExamples.example6x6} />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
