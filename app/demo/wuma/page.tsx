import { WumaSudokuGrid } from "@/components/gong";
import { GongLayout, PuzzleCard, RuleBox } from "@/components/gong/GongLayout";
import { wumaExample } from "@/lib/gong/puzzles";
export default function WumaDemoPage() {
  return (
    <GongLayout title="无马数独 Demo" subtitle="WumaSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        6×6 数独，填入 1~6，每行/列/宫不重复。马步位置（一横两纵或两横一纵）的两格数字不能相同。
      </RuleBox>

      <section className="mb-8">
        <h2 className="mb-3 text-base font-medium">Props 示例</h2>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-[var(--gong-bg2)] p-4 text-xs text-[var(--gong-text2)]">
{`<WumaSudokuGrid
  given={[[1,1,1], [1,2,2], ...]}  // [行,列,值]
  answer={[[1,2,3,6,5,4], ...]}
/>`}
        </pre>
        <PuzzleCard title="6×6 无马数独">
          <WumaSudokuGrid given={wumaExample.given} answer={wumaExample.answer} />
        </PuzzleCard>
      </section>
    </GongLayout>
  );
}
