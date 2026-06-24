import { DemoExample, JuchiSudokuGrid } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { juchiExamples } from "@/components/gong/utils/puzzles";

export default function JuchiDemoPage() {
  return (
    <GongLayout title="锯齿数独 Demo" subtitle="JuchiSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        将数字 1~N 填入空格内，使得每行、每列及每个不规则宫（粗线框）内的数字均不重复。
        hLine 为 <code>[行, 竖线号]</code>（1=左外框，colCount+1=右外框，可省略外框线）；
        vLine 为 <code>[列, 横线号]</code>（1=上外框，rowCount+1=下外框，可省略外框线）。
        6×6 棋盘线号均为 1~7。
      </RuleBox>

      <DemoExample
        title="6×6 锯齿数独 · 闯关 10"
        componentName="JuchiSudokuGrid"
        Component={JuchiSudokuGrid}
        props={juchiExamples.example6x6}
      />
    </GongLayout>
  );
}
