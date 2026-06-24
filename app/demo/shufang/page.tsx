import { DemoExample, ShufangGrid } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { shufangExamples } from "@/components/gong/utils/puzzles";

export default function ShufangDemoPage() {
  return (
    <GongLayout title="数方组件 Demo" subtitle="ShufangGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">交互：</strong>
        与数连相同——点击数字格选色，再点击空白格扩展区域。检查答案时按数方规则自动校验（矩形区域、面积等于数字）。
      </RuleBox>

      <DemoExample
        title="5×5 数方"
        componentName="ShufangGrid"
        Component={ShufangGrid}
        props={shufangExamples.example1}
        variantKind="shufang"
      />
    </GongLayout>
  );
}
