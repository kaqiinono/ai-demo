"use client";

import { useCallback, useMemo, useState } from "react";
import type { WumaSudokuProps } from "@/lib/gong/types";
import { applyValidateColors, validateWumaSudoku } from "@/lib/gong/validators";
import { givenToGrid } from "@/lib/gong/utils";
import { ActionButton, ResultMessage } from "./shared";

const SIZE = 6;

function boxBorderClass(r: number, c: number): string {
  const classes: string[] = [];
  if (c === 2) classes.push("gong-box-r");
  if (r === 1 || r === 3) classes.push("gong-box-b");
  return classes.join(" ");
}

export function WumaSudokuGrid({ given, answer, onCheck }: WumaSudokuProps) {
  const givenGrid = useMemo(() => givenToGrid(SIZE, given), [given]);
  const [values, setValues] = useState<string[][]>(() =>
    Array.from({ length: SIZE }, (_, r) =>
      Array.from({ length: SIZE }, (_, c) => (givenGrid[r][c] > 0 ? String(givenGrid[r][c]) : "")),
    ),
  );
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState<"ok" | "err" | "">("");
  const [cellColors, setCellColors] = useState<Record<string, string>>({});

  const setCell = (r: number, c: number, raw: string) => {
    const v = raw.replace(/[^1-6]/g, "").slice(0, 1);
    setValues((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = v;
      return next;
    });
    setCellColors((prev) => {
      const next = { ...prev };
      delete next[`${r}-${c}`];
      return next;
    });
  };

  const check = useCallback(() => {
    const result = validateWumaSudoku(values);
    const colors: Record<string, string> = {};
    for (const [key, color] of Object.entries(applyValidateColors(SIZE, givenGrid, result))) {
      colors[key.replace(",", "-")] = color;
    }
    setCellColors(colors);
    setMessage(result.message);
    setMsgType(result.ok ? "ok" : "err");
    onCheck?.(result.ok);
  }, [values, givenGrid, onCheck]);

  const showAnswerFn = () => {
    if (!answer) return;
    const colors: Record<string, string> = {};
    setValues(
      Array.from({ length: SIZE }, (_, r) =>
        Array.from({ length: SIZE }, (_, c) =>
          givenGrid[r][c] > 0 ? String(givenGrid[r][c]) : String(answer[r][c]),
        ),
      ),
    );
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (givenGrid[r][c] === 0) colors[`${r}-${c}`] = "var(--gong-accent)";
      }
    }
    setCellColors(colors);
    setMessage("答案已显示");
    setMsgType("ok");
  };

  const reset = () => {
    setValues(
      Array.from({ length: SIZE }, (_, r) =>
        Array.from({ length: SIZE }, (_, c) => (givenGrid[r][c] > 0 ? String(givenGrid[r][c]) : "")),
      ),
    );
    setCellColors({});
    setMessage("");
    setMsgType("");
  };

  return (
    <div>
      <div className="flex justify-center">
        <table className="gong-table">
          <tbody>
            {Array.from({ length: SIZE }, (_, r) => (
              <tr key={r}>
                {Array.from({ length: SIZE }, (_, c) => {
                  const isGiven = givenGrid[r][c] > 0;
                  return (
                    <td key={c} className={`gong-cell ${boxBorderClass(r, c)} ${isGiven ? "" : "cursor-text"}`}>
                      {isGiven ? (
                        <span>{givenGrid[r][c]}</span>
                      ) : (
                        <input
                          type="text"
                          maxLength={1}
                          value={values[r][c]}
                          onChange={(e) => setCell(r, c, e.target.value)}
                          className="h-full w-full border-none bg-transparent text-center text-lg font-semibold outline-none"
                          style={{ color: cellColors[`${r}-${c}`] ?? "var(--gong-blue)" }}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <ActionButton variant="primary" onClick={check}>
          检查
        </ActionButton>
        {answer && <ActionButton onClick={showAnswerFn}>答案</ActionButton>}
        <ActionButton variant="danger" onClick={reset}>
          重置
        </ActionButton>
      </div>
      <ResultMessage message={message} type={msgType} />
    </div>
  );
}
