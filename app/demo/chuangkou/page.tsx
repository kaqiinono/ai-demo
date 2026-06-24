import { ChuangkouSudokuGrid, DemoExample } from "@/components/gong";
import { GongLayout, RuleBox } from "@/components/demo/GongLayout";
import { chuangkouExample } from "@/components/gong/utils/puzzles";

export default function ChuangkouDemoPage() {
  return (
    <GongLayout title="窗口数独 Demo" subtitle="ChuangkouSudokuGrid" embedded>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">规则：</strong>
        9×9 数独，填入 1~9。除行/列/宫外，四个 3×3 窗口区域（浅橙色高亮）内数字也不能重复。
        window 省略时自动使用默认四窗口（间隔 1 格、尺寸与宫相同）。
      </RuleBox>

      <DemoExample
        title="9×9 窗口数独"
        componentName="ChuangkouSudokuGrid"
        Component={ChuangkouSudokuGrid}
        props={chuangkouExample}
        variantKind="chuangkou"
      />
    </GongLayout>
  );
}
