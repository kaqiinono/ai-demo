"use client";

import { useCallback, useMemo, useState } from "react";
import { GONG_COLORS } from "@/components/gong/utils/constants";
import type { ShufangProps } from "@/components/gong/utils/types";
import { validateShufang } from "@/components/gong/utils/validators";
import { coordsToGrid, resolveGridSize } from "@/components/gong/utils/utils";
import { ActionButton, ColorPalette, ResultMessage } from "./shared";

function regionId(r: number, c: number): string {
  return `${r},${c}`;
}

export function ShufangGrid({ rows, cells, onCheck }: ShufangProps) {
  const { rowCount, colCount } = useMemo(() => resolveGridSize(rows), [rows]);
  const grid = useMemo(() => coordsToGrid(rowCount, colCount, cells), [rowCount, colCount, cells]);

  const { regionColor, paletteItems } = useMemo(() => {
    const clues: { key: string; label: number; colorIndex: number }[] = [];
    const colorMap: Record<string, number> = {};
    let idx = 0;
    for (let r = 0; r < rowCount; r++) {
      for (let c = 0; c < colCount; c++) {
        if (grid[r][c] > 0) {
          const key = regionId(r, c);
          colorMap[key] = idx % GONG_COLORS.length;
          clues.push({ key, label: grid[r][c], colorIndex: colorMap[key] });
          idx++;
        }
      }
    }
    return { regionColor: colorMap, paletteItems: clues };
  }, [grid, rowCount, colCount]);

  const [painted, setPainted] = useState<(string | null)[][]>(() =>
    Array.from({ length: rowCount }, () => Array<string | null>(colCount).fill(null)),
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState<"ok" | "err" | "">("");

  const buildRegions = useCallback(
    (state: (string | null)[][]) => {
      const regions: (string | null)[][] = Array.from({ length: rowCount }, () => Array(colCount).fill(null));
      for (let r = 0; r < rowCount; r++) {
        for (let c = 0; c < colCount; c++) {
          regions[r][c] = grid[r][c] > 0 ? regionId(r, c) : state[r][c];
        }
      }
      return regions;
    },
    [grid, rowCount, colCount],
  );

  const selectColor = (key: string) => {
    setSelected((prev) => (prev === key ? null : key));
    setMessage("");
  };

  const paintCell = (r: number, c: number) => {
    if (grid[r][c] > 0) {
      selectColor(regionId(r, c));
      return;
    }
    if (!selected) {
      setMessage("请先点击一个数字格选择颜色");
      setMsgType("err");
      return;
    }
    setMessage("");
    setPainted((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = next[r][c] === selected ? null : selected;
      return next;
    });
  };

  const check = useCallback(() => {
    const result = validateShufang(grid, buildRegions(painted), rowCount, colCount);
    setMessage(result.message);
    setMsgType(result.ok ? "ok" : "err");
    onCheck?.(result.ok);
  }, [buildRegions, grid, painted, rowCount, colCount, onCheck]);

  const reset = () => {
    setPainted(Array.from({ length: rowCount }, () => Array<string | null>(colCount).fill(null)));
    setSelected(null);
    setMessage("");
    setMsgType("");
  };

  const cellStyle = (r: number, c: number) => {
    const id = grid[r][c] > 0 ? regionId(r, c) : painted[r][c];
    if (!id) return undefined;
    const col = GONG_COLORS[regionColor[id] % GONG_COLORS.length];
    return { background: col.bg, color: col.text };
  };

  return (
    <div>
      {paletteItems.length > 0 && (
        <ColorPalette items={paletteItems} selected={selected} onSelect={(k) => selectColor(String(k))} />
      )}
      <div className="flex justify-center">
        <table className="gong-table">
          <tbody>
            {Array.from({ length: rowCount }, (_, r) => (
              <tr key={r}>
                {Array.from({ length: colCount }, (_, c) => {
                  const v = grid[r][c];
                  return (
                    <td
                      key={c}
                      className={`gong-cell ${v > 0 ? "cursor-default" : "cursor-pointer"}`}
                      style={cellStyle(r, c)}
                      onClick={() => paintCell(r, c)}
                    >
                      {v > 0 ? v : ""}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex gap-2">
        <ActionButton variant="primary" onClick={check}>
          检查答案
        </ActionButton>
        <ActionButton variant="danger" onClick={reset}>
          重置
        </ActionButton>
      </div>
      <ResultMessage message={message} type={msgType} />
    </div>
  );
}
