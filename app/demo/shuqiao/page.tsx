import { DemoExample, ShuqiaoGrid } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { shuqiaoExamples } from "@/components/gong/utils/puzzles";

export default function ShuqiaoDemoPage() {
  return (
    <GongLayout title="数桥组件 Demo" subtitle="ShuqiaoGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">Props：</strong>
        rows 为 [行数] 或 [行数, 列数]；cells 为 [行, 列, 桥数]；格子线透明，数字显示在彩色圆圈中。点击两岛间空白区域搭桥（0→1→2→0），超出岛桥数限制时清除所有连线。检查答案时验证每个岛的实际连线数与圆圈数字一致。
      </RuleBox>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-6">
        <DemoExample
          title="例题"
          componentName="ShuqiaoGrid"
          Component={ShuqiaoGrid}
          props={shuqiaoExamples.example1}
          variantKind="shuqiao"
        />
        <DemoExample
          title="练一练"
          componentName="ShuqiaoGrid"
          Component={ShuqiaoGrid}
          props={shuqiaoExamples.example2}
          variantKind="shuqiao"
        />
      </section>
    </GongLayout>
  );
}
