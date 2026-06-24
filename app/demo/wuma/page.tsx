import { DemoExample, WumaSudokuGrid } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { wumaExample } from "@/components/gong/utils/puzzles";

export default function WumaDemoPage() {
  return (
    <GongLayout title="无马数独 Demo" subtitle="WumaSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        rows 为 <code>[行数]</code> 或 <code>[行数, 列数]</code>，通常为 <code>[6]</code>；cells 为{" "}
        <code>[行, 列, 值]</code>。检查答案时按无马数独规则自动校验（行/列/宫 + 马步约束）。
      </RuleBox>

      <DemoExample
        title="6×6 无马数独"
        componentName="WumaSudokuGrid"
        Component={WumaSudokuGrid}
        props={wumaExample}
        variantKind="wuma"
      />
    </GongLayout>
  );
}
