"use client";

import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { buildBudengIneqMaps, resolveBudengGridSize } from "@/lib/gong/budeng";
import type { BudengSudokuProps, InequalityOp } from "@/lib/gong/types";
import { applyValidateColors, validateBudengSudoku } from "@/lib/gong/validators";
import {
  coordsToGrid,
  isSudokuBoxBorderBottom,
  isSudokuBoxBorderRight,
  sudokuBoxSize,
} from "@/lib/gong/utils";
import { ActionButton, ResultMessage } from "./shared";

function displayIneq(op: InequalityOp, vertical: boolean): string {
  if (!op) return "";
  if (vertical) return op === "<" ? "∧" : "∨";
  return op;
}

function emptyValues(rowCount: number, colCount: number, givenGrid: number[][]): string[][] {
  return Array.from({ length: rowCount }, (_, r) =>
    Array.from({ length: colCount }, (_, c) => (givenGrid[r][c] > 0 ? String(givenGrid[r][c]) : "")),
  );
}

export function BudengSudokuGrid({
  rows,
  hIneq = [],
  vIneq = [],
  cells = [],
  onCheck,
}: BudengSudokuProps) {
  const { rowCount, colCount } = useMemo(() => resolveBudengGridSize(rows), [rows]);
  const size = rowCount;
  const boxSize = sudokuBoxSize(rowCount === colCount ? rowCount : 0);
  const digitPattern = useMemo(() => new RegExp(`[^1-${rowCount}]`, "g"), [rowCount]);

  const { hMap, vMap } = useMemo(
    () => buildBudengIneqMaps(hIneq, vIneq, rowCount),
    [hIneq, vIneq, rowCount],
  );
  const givenGrid = useMemo(() => coordsToGrid(rowCount, colCount, cells), [rowCount, colCount, cells]);

  const [values, setValues] = useState<string[][]>(() => emptyValues(rowCount, colCount, givenGrid));
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState<"ok" | "err" | "">("");
  const [cellColors, setCellColors] = useState<Record<string, string>>({});

  useEffect(() => {
    setValues(emptyValues(rowCount, colCount, givenGrid));
    setCellColors({});
    setMessage("");
    setMsgType("");
  }, [rowCount, colCount, givenGrid]);

  const setCell = (r: number, c: number, raw: string) => {
    const v = raw.replace(digitPattern, "").slice(0, 1);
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
    const result = validateBudengSudoku(values, hMap, vMap, rowCount, colCount);
    const colors: Record<string, string> = {};
    for (const [key, color] of Object.entries(applyValidateColors(size, givenGrid, result))) {
      colors[key.replace(",", "-")] = color;
    }
    setCellColors(colors);
    setMessage(result.message);
    setMsgType(result.ok ? "ok" : "err");
    onCheck?.(result.ok);
  }, [values, hMap, vMap, rowCount, colCount, size, givenGrid, onCheck]);

  const reset = () => {
    setValues(emptyValues(rowCount, colCount, givenGrid));
    setCellColors({});
    setMessage("");
    setMsgType("");
  };

  const cellPx = rowCount <= 3 ? 52 : rowCount >= 5 ? 40 : 46;

  return (
    <div>
      <div className="flex justify-center">
        <table className="border-collapse">
          <tbody>
            {Array.from({ length: rowCount }, (_, r) => (
              <Fragment key={`group-${r}`}>
                <tr>
                  {Array.from({ length: colCount }, (_, c) => (
                    <Fragment key={`cell-group-${r}-${c}`}>
                      <td
                        className="relative border border-[var(--gong-border2)] bg-[var(--gong-bg)] text-center align-middle"
                        style={{
                          width: cellPx,
                          height: cellPx,
                          borderRight: isSudokuBoxBorderRight(c, colCount, boxSize)
                            ? "2px solid var(--gong-text2)"
                            : undefined,
                          borderBottom: isSudokuBoxBorderBottom(r, rowCount, boxSize)
                            ? "2px solid var(--gong-text2)"
                            : undefined,
                        }}
                      >
                        {givenGrid[r][c] > 0 ? (
                          <span className="text-lg font-semibold">{givenGrid[r][c]}</span>
                        ) : (
                          <input
                            type="text"
                            maxLength={1}
                            value={values[r]?.[c] ?? ""}
                            onChange={(e) => setCell(r, c, e.target.value)}
                            className="h-full w-full border-none bg-transparent text-center text-xl font-semibold outline-none"
                            style={{ color: cellColors[`${r}-${c}`] ?? "var(--gong-blue)" }}
                          />
                        )}
                      </td>
                      {c < colCount - 1 && (
                        <td className="w-5 border-none text-center text-sm font-bold text-[var(--gong-coral)]">
                          {displayIneq(hMap[r]?.[c] ?? null, false)}
                        </td>
                      )}
                    </Fragment>
                  ))}
                </tr>
                {r < rowCount - 1 && (
                  <tr>
                    {Array.from({ length: colCount }, (_, c) => (
                      <Fragment key={`v-group-${r}-${c}`}>
                        <td className="h-[18px] border-none text-center text-xs font-bold text-[var(--gong-coral)]">
                          {displayIneq(vMap[r]?.[c] ?? null, true)}
                        </td>
                        {c < colCount - 1 && <td className="w-5 border-none" />}
                      </Fragment>
                    ))}
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <ActionButton variant="primary" onClick={check}>
          检查
        </ActionButton>
        <ActionButton variant="danger" onClick={reset}>
          重置
        </ActionButton>
      </div>
      <ResultMessage message={message} type={msgType} />
    </div>
  );
}
