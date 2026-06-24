import { ChangguiSudokuGrid, DemoExample } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { changguiExamples } from "@/components/gong/utils/puzzles";

export default function ChangguiDemoPage() {
  return (
    <GongLayout title="常规数独 Demo" subtitle="ChangguiSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        将数字 1~N 填入空格内，使得每行、每列、每宫内的数字均不重复。
      </RuleBox>

      <DemoExample
        title="4×4 常规数独"
        componentName="ChangguiSudokuGrid"
        Component={ChangguiSudokuGrid}
        props={changguiExamples.example4x4}
      />
    </GongLayout>
  );
}
