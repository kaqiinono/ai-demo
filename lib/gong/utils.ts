import type { BudengGridSize, CellCoord, ChuangkouWindowConfig } from "./types";

export function coordsToGrid(rows: number, cols: number, cells: CellCoord[]): number[][] {
  const grid = Array.from({ length: rows }, () => Array<number>(cols).fill(0));
  for (const [r, c, v] of cells) {
    if (r >= 1 && r <= rows && c >= 1 && c <= cols) {
      grid[r - 1][c - 1] = v;
    }
  }
  return grid;
}

export function givenToGrid(size: number, given: CellCoord[]): number[][] {
  return coordsToGrid(size, size, given);
}

export function bridgeKey(a: { row: number; col: number }, b: { row: number; col: number }): string {
  const ka = `${a.row},${a.col}`;
  const kb = `${b.row},${b.col}`;
  return [ka, kb].sort().join("-");
}

export function islandCoordKey(row: number, col: number): string {
  return `${row},${col}`;
}

export function sudokuBoxSize(n: number): number {
  const s = Math.sqrt(n);
  return Number.isInteger(s) ? s : 0;
}

export function isSudokuBoxBorderRight(c: number, colCount: number, boxSize: number): boolean {
  return boxSize > 0 && (c + 1) % boxSize === 0 && c < colCount - 1;
}

export function isSudokuBoxBorderBottom(r: number, rowCount: number, boxSize: number): boolean {
  return boxSize > 0 && (r + 1) % boxSize === 0 && r < rowCount - 1;
}

export function resolveGridSize(rows: BudengGridSize): { rowCount: number; colCount: number } {
  const rowCount = rows[0];
  const colCount = rows[1] ?? rowCount;
  return { rowCount, colCount };
}

export interface WindowRegion {
  r1: number;
  r2: number;
  c1: number;
  c2: number;
}

export function parseChuangkouWindows(window: ChuangkouWindowConfig): WindowRegion[] {
  const [positions, size] = window;
  const winRows = size[0];
  const winCols = size[1] ?? winRows;
  return positions.map(([startRow, startCol]) => ({
    r1: startRow - 1,
    r2: startRow - 1 + winRows - 1,
    c1: startCol - 1,
    c2: startCol - 1 + winCols - 1,
  }));
}

export function isInWindowRegions(r: number, c: number, regions: WindowRegion[]): boolean {
  return regions.some(({ r1, r2, c1, c2 }) => r >= r1 && r <= r2 && c >= c1 && c <= c2);
}

export function isRectBoxBorderRight(c: number, colCount: number, boxCols: number): boolean {
  return boxCols > 0 && (c + 1) % boxCols === 0 && c < colCount - 1;
}

export function isRectBoxBorderBottom(r: number, rowCount: number, boxRows: number): boolean {
  return boxRows > 0 && (r + 1) % boxRows === 0 && r < rowCount - 1;
}

export function resolveSudokuBoxDimensions(
  rowCount: number,
  colCount: number,
): { boxRows: number; boxCols: number } | null {
  if (rowCount !== colCount) return null;
  const s = Math.sqrt(rowCount);
  if (Number.isInteger(s)) return { boxRows: s, boxCols: s };
  if (rowCount === 6) return { boxRows: 2, boxCols: 3 };
  return null;
}

export function isOnSudokuDiagonal(r: number, c: number, size: number): boolean {
  return r === c || r + c === size - 1;
}
