import { DemoExample, DuijiaoxianSudokuGrid } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { duijiaoxianExamples } from "@/components/gong/utils/puzzles";

export default function DuijiaoxianDemoPage() {
  return (
    <GongLayout title="对角线数独 Demo" subtitle="DuijiaoxianSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        将数字 1~N 填入空格内，使得每行、每列、每宫及两条主对角线上的数字均不重复。
      </RuleBox>

      <DemoExample
        title="6×6 对角线数独"
        componentName="DuijiaoxianSudokuGrid"
        Component={DuijiaoxianSudokuGrid}
        props={duijiaoxianExamples.example6x6}
      />
    </GongLayout>
  );
}
