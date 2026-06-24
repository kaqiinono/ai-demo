"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BudengSudokuGrid,
  ChuangkouSudokuGrid,
  ShufangGrid,
  ShulianGrid,
  ShuqiaoGrid,
  VariantPuzzleCard,
  WumaSudokuGrid,
} from "@/components/gong";
import { RuleBox } from "@/components/demo/GongLayout";
import { consolidation } from "@/components/gong/utils/consolidation";
import {
  budengExamples,
  chuangkouExample,
  shufangExamples,
  shulianExamples,
  shuqiaoExamples,
  wumaExample,
} from "@/components/gong/utils/puzzles";
import "@/components/demo/gong.css";

const TABS = [
  { id: "shulian", label: "数连" },
  { id: "shufang", label: "数方" },
  { id: "shuqiao", label: "数桥" },
  { id: "budeng", label: "不等号数独" },
  { id: "wuma", label: "无马数独" },
  { id: "chuangkou", label: "窗口数独" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function GongPage() {
  const [active, setActive] = useState<TabId>("shulian");

  return (
    <div className="gong-theme min-h-screen">
      <header className="flex items-baseline gap-4 border-b border-[var(--gong-border)] bg-[var(--gong-bg)] px-8 py-4">
        <h1 className="text-xl font-medium">方格中的秘密</h1>
        <span className="text-[13px] text-[var(--gong-text3)]">目标班 一年级 · 第47讲 · 互动练习</span>
        <Link href="/demo" className="ml-auto text-sm text-[var(--gong-blue)] hover:underline">
          组件 Demo →
        </Link>
      </header>

      <div className="flex gap-1 overflow-x-auto px-8 pt-5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`whitespace-nowrap rounded-t-[10px] border border-b-0 border-[var(--gong-border)] px-4 py-2 text-[13.5px] ${
              active === tab.id
                ? "bg-[var(--gong-bg)] font-medium text-[var(--gong-text)]"
                : "bg-[var(--gong-bg3)] text-[var(--gong-text2)] hover:bg-[var(--gong-bg2)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mx-8 mb-8 rounded-b-[14px] rounded-tr-[14px] border border-t-0 border-[var(--gong-border)] bg-[var(--gong-bg)] px-8 py-6">
        {active === "shulian" && <ShulianPanel />}
        {active === "shufang" && <ShufangPanel />}
        {active === "shuqiao" && <ShuqiaoPanel />}
        {active === "budeng" && <BudengPanel />}
        {active === "wuma" && <WumaPanel />}
        {active === "chuangkou" && <ChuangkouPanel />}
      </div>
    </div>
  );
}

function ShulianPanel() {
  return (
    <>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">数连规则：</strong>
        将相同的数字两两相连，连线只能横向或纵向行走，连线之间不可交叉或重叠，要走过所有的格子。
      </RuleBox>
      <h2 className="mb-4 text-base font-medium">数连练习</h2>
      <p className="mb-4 text-[13px] text-[var(--gong-text3)]">
        点击数字格选择颜色 → 再点击空格涂色延伸路径 → 到达匹配数字时自动完成该路径
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="例题 1 · 5×5"
          kind="shulian"
          initialProps={shulianExamples.example1}
          Component={ShulianGrid}
        />
        <VariantPuzzleCard
          title="练一练 · 5×5"
          kind="shulian"
          initialProps={shulianExamples.example2}
          Component={ShulianGrid}
        />
      </div>
      <h3 className="mb-4 mt-8 text-base font-medium">课后巩固</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="巩固 · 数连 5×5"
          kind="shulian"
          initialProps={consolidation.shulian}
          Component={ShulianGrid}
        />
      </div>
    </>
  );
}

function ShufangPanel() {
  return (
    <>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">数方规则：</strong>
        将棋盘划分为长方形和正方形方片，每一片包含一个数字，该数字表示方片的面积（每小格面积为1）。
      </RuleBox>
      <h2 className="mb-4 text-base font-medium">数方练习</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="练一练 · 5×5"
          kind="shufang"
          initialProps={shufangExamples.example1}
          Component={ShufangGrid}
        />
        <PuzzleCardHint />
      </div>
      <h3 className="mb-4 mt-8 text-base font-medium">课后巩固</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="巩固 · 数方 5×5"
          kind="shufang"
          initialProps={consolidation.shufang}
          Component={ShufangGrid}
        />
      </div>
    </>
  );
}

function ShuqiaoPanel() {
  return (
    <>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">数桥规则：</strong>
        圆圈是岛，用直线（桥）将岛连接，圈中数字表示该岛上桥的数量。桥只能水平或垂直，不能斜向或交叉，不能跨越其他岛。岛与岛之间最多两座桥，所有岛必须连成一片。
      </RuleBox>
      <h2 className="mb-4 text-base font-medium">数桥练习</h2>
      <p className="mb-4 text-[13px] text-[var(--gong-text3)]">
        点击两个相邻岛之间的空白区域来搭桥，再次点击增加第二座桥，超出限制将清除所有连线。
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        <VariantPuzzleCard
          title="例题 2 · 数桥"
          kind="shuqiao"
          initialProps={shuqiaoExamples.example1}
          Component={ShuqiaoGrid}
        />
        <VariantPuzzleCard
          title="练一练 · 数桥"
          kind="shuqiao"
          initialProps={shuqiaoExamples.example2}
          Component={ShuqiaoGrid}
        />
      </div>
      <h3 className="mb-4 mt-8 text-base font-medium">课后巩固</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        <VariantPuzzleCard
          title="巩固 · 数桥 5×5"
          kind="shuqiao"
          initialProps={consolidation.shuqiao}
          Component={ShuqiaoGrid}
        />
      </div>
    </>
  );
}

function BudengPanel() {
  return (
    <>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">不等号数独规则：</strong>
        填入1~4，使每行、每列、每宫数字不重复，且标有大于/小于号的相邻两格满足大小关系。
      </RuleBox>
      <h2 className="mb-4 text-base font-medium">不等号数独练习</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="练习题 1"
          kind="budeng"
          initialProps={budengExamples.example1}
          Component={BudengSudokuGrid}
        />
        <VariantPuzzleCard
          title="练习题 2"
          kind="budeng"
          initialProps={budengExamples.example2}
          Component={BudengSudokuGrid}
        />
      </div>
      <h3 className="mb-4 mt-8 text-base font-medium">课后巩固</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="巩固 · 不等号 4×4"
          kind="budeng"
          initialProps={consolidation.budeng}
          Component={BudengSudokuGrid}
        />
      </div>
    </>
  );
}

function WumaPanel() {
  return (
    <>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">无马数独规则：</strong>
        填入1~6，每行、每列、每宫不重复，且形成国际象棋马步位置的两格数字不能相同。
      </RuleBox>
      <h2 className="mb-4 text-base font-medium">无马数独练习</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="练一练 · 6×6"
          kind="wuma"
          initialProps={wumaExample}
          Component={WumaSudokuGrid}
        />
        <KnightHintCard />
      </div>
      <h3 className="mb-4 mt-8 text-base font-medium">课后巩固</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <VariantPuzzleCard
          title="巩固 · 无马 6×6"
          kind="wuma"
          initialProps={consolidation.wuma}
          Component={WumaSudokuGrid}
        />
      </div>
    </>
  );
}

function ChuangkouPanel() {
  return (
    <>
      <RuleBox>
        <strong className="text-[var(--gong-text)]">窗口数独规则：</strong>
        填入1~9，每行、每列、每宫及四个窗口区域（浅橙色3×3）内数字均不重复。
      </RuleBox>
      <h2 className="mb-4 text-base font-medium">窗口数独练习</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        <VariantPuzzleCard
          title="练一练 · 9×9"
          kind="chuangkou"
          initialProps={chuangkouExample}
          Component={ChuangkouSudokuGrid}
        />
        <WindowHintCard />
      </div>
      <h3 className="mb-4 mt-8 text-base font-medium">课后巩固</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        <VariantPuzzleCard
          title="巩固 · 窗口 9×9"
          kind="chuangkou"
          initialProps={consolidation.chuangkou}
          Component={ChuangkouSudokuGrid}
        />
      </div>
    </>
  );
}

function PuzzleCardHint() {
  return (
    <div className="rounded-[14px] border border-[var(--gong-border)] bg-[var(--gong-accent-l)] p-5">
      <h3 className="mb-3 text-sm font-medium text-[var(--gong-accent)]">解题提示</h3>
      <ul className="list-inside list-disc space-y-1 text-[13.5px] leading-relaxed text-[var(--gong-text2)]">
        <li>
          从<strong>角落</strong>或<strong>边缘</strong>的数字开始
        </li>
        <li>
          每个数字只属于<strong>一个</strong>方片
        </li>
        <li>方片只能是长方形或正方形</li>
        <li>面积 = 长 × 宽（格数之积）</li>
        <li>所有方片必须覆盖整个棋盘</li>
      </ul>
    </div>
  );
}

function KnightHintCard() {
  return (
    <div className="rounded-[14px] border border-[var(--gong-border)] bg-[var(--gong-accent-l)] p-5">
      <h3 className="mb-3 text-sm font-medium text-[var(--gong-accent)]">马步示意</h3>
      <p className="mb-3 text-[13px] text-[var(--gong-text2)]">★与中心●形成马步，数字不能相同：</p>
      <KnightDiagram />
    </div>
  );
}

function WindowHintCard() {
  return (
    <div className="rounded-[14px] border border-[var(--gong-border)] bg-[var(--gong-accent-l)] p-5">
      <h3 className="mb-3 text-sm font-medium text-[var(--gong-accent)]">窗口区域</h3>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {[
          ["左上", "行2-4，列2-4"],
          ["右上", "行2-4，列6-8"],
          ["左下", "行6-8，列2-4"],
          ["右下", "行6-8，列6-8"],
        ].map(([label, desc]) => (
          <div
            key={label}
            className="rounded-lg bg-[rgba(186,117,23,0.15)] p-2 text-center text-xs text-[var(--gong-warn)]"
          >
            {label}
            <br />
            {desc}
          </div>
        ))}
      </div>
    </div>
  );
}

function KnightDiagram() {
  const ms = [
    [0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1],
    [0, 0, "●", 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
  ];
  return (
    <div className="flex justify-center">
      <table className="border-collapse">
        <tbody>
          {ms.map((row, r) => (
            <tr key={r}>
              {row.map((v, c) => (
                <td
                  key={c}
                  className="h-[34px] w-[34px] border border-[var(--gong-border2)] text-center"
                  style={{
                    fontSize: v === "●" ? 18 : 13,
                    color: v === "●" ? "var(--gong-text)" : "var(--gong-purple)",
                  }}
                >
                  {v === 1 ? "★" : v === 0 ? "" : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
