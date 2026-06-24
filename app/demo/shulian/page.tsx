import { DemoExample, ShulianGrid } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { shulianExamples } from "@/components/gong/utils/puzzles";

export default function ShulianDemoPage() {
  return (
    <GongLayout title="数连组件 Demo" subtitle="ShulianGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">Props：</strong>
        rows 为 [行数] 或 [行数, 列数]（列数省略时取行数）；cells 为坐标数组 [行, 列, 数字]（从 1 开始）。检查答案时按数连规则自动校验（全覆盖、同色连通）。
      </RuleBox>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        <DemoExample
          title="例题 1"
          componentName="ShulianGrid"
          Component={ShulianGrid}
          props={shulianExamples.example1}
          variantKind="shulian"
        />
        <DemoExample
          title="练一练"
          componentName="ShulianGrid"
          Component={ShulianGrid}
          props={shulianExamples.example2}
          variantKind="shulian"
        />
      </section>
    </GongLayout>
  );
}
