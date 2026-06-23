import { ChangguiSudokuGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { changguiExamples } from "@/lib/gong/puzzles";

export default function ChangguiDemoPage() {
  return (
    <GongLayout title="常规数独 Demo" subtitle="ChangguiSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        将数字 1~N 填入空格内，使得每行、每列、每宫内的数字均不重复。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">Props 示例</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<ChangguiSudokuGrid
  rows={[4]}
  cells={[[1,1,3], [1,4,4], [2,4,3], [3,3,4], [4,2,2], [4,3,3]]}
/>`}
        </pre>
        <PuzzleCard title="4×4 常规数独">
          <ChangguiSudokuGrid {...changguiExamples.example4x4} />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
