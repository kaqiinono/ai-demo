import { BudengSudokuGrid, DemoExample } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { budengExamples } from "@/components/gong/utils/puzzles";

export default function BudengDemoPage() {
  return (
    <GongLayout title="不等号数独 Demo" subtitle="BudengSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">入参格式：</strong>
        rows 为 <code>[行数]</code> 或 <code>[行数, 列数]</code>。
        hIneq 为 <code>[行, 竖线号, 符号]</code>（左→右，竖线 2=第1-2列之间）；
        vIneq 为 <code>[列, 横线号, 符号]</code>（上→下，横线 2=第1-2行之间）；cells 为{" "}
        <code>[行, 列, 值]</code>。
      </RuleBox>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        <DemoExample
          title="3×3 示例"
          componentName="BudengSudokuGrid"
          Component={BudengSudokuGrid}
          props={budengExamples.example3x3}
          variantKind="budeng"
        />
        <DemoExample
          title="4×4 练习题 1"
          componentName="BudengSudokuGrid"
          Component={BudengSudokuGrid}
          props={budengExamples.example1}
          variantKind="budeng"
        />
        <DemoExample
          title="4×4 练习题 2"
          componentName="BudengSudokuGrid"
          Component={BudengSudokuGrid}
          props={budengExamples.example2}
          variantKind="budeng"
        />
      </section>
    </GongLayout>
  );
}
