import type { InequalityOp, IneqCoord, BudengGridSize } from "./types";

export function resolveBudengGridSize(rows: BudengGridSize): { rowCount: number; colCount: number } {
  const rowCount = rows[0];
  const colCount = rows[1] ?? rowCount;
  return { rowCount, colCount };
}

/** 将坐标格式不等号转为渲染/校验用的二维表 */
export function buildBudengIneqMaps(
  hIneq: IneqCoord[] = [],
  vIneq: IneqCoord[] = [],
  size: number,
): { hMap: InequalityOp[][]; vMap: InequalityOp[][] } {
  const hMap: InequalityOp[][] = Array.from({ length: size }, () =>
    Array<InequalityOp>(size - 1).fill(null),
  );
  const vMap: InequalityOp[][] = Array.from({ length: size - 1 }, () =>
    Array<InequalityOp>(size).fill(null),
  );

  for (const [row, col, op] of hIneq) {
    if (!op || row < 1 || row > size || col < 1 || col > size - 1) continue;
    hMap[row - 1][col - 1] = op;
  }

  for (const [row, col, op] of vIneq) {
    if (!op || row < 1 || row > size || col < 1 || col > size - 1) continue;
    // 棋盘顺时针旋转 90° 后第 row 行第 col 根横线 → 原棋盘第 col 条竖线（列号为 row）
    const origCol = row;
    const origRowLower = size - col;
    if (origRowLower < 1 || origRowLower >= size || origCol < 1 || origCol > size) continue;
    vMap[origRowLower - 1][origCol - 1] = op;
  }

  return { hMap, vMap };
}

/** 旋转 90° 后的竖线坐标 → 原棋盘竖线位置（用于展示说明） */
export function rotatedVIneqToOriginal(
  row: number,
  col: number,
  size: number,
): { betweenRows: [number, number]; col: number } {
  const origCol = row;
  const origRowLower = size - col;
  return { betweenRows: [origRowLower, origRowLower + 1], col: origCol };
}
