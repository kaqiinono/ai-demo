import { ChuangkouSudokuGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { chuangkouExample } from "@/lib/gong/puzzles";
export default function ChuangkouDemoPage() {
  return (
    <GongLayout title="窗口数独 Demo" subtitle="ChuangkouSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        9×9 数独，填入 1~9。除行/列/宫外，四个 3×3 窗口区域（浅橙色高亮）内数字也不能重复。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">Props 示例</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<ChuangkouSudokuGrid
  rows={[9]}
  cells={[[2,3,4], ...]}
  window={[[[2,2],[2,6],[5,2],[5,6]],[3,3]]}
/>`}
        </pre>
        <PuzzleCard title="9×9 窗口数独">
          <ChuangkouSudokuGrid
            rows={chuangkouExample.rows}
            cells={chuangkouExample.cells}
            window={chuangkouExample.window}
          />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
