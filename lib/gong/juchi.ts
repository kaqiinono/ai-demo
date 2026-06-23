import type { HLineCoord, RegionPos, VLineCoord } from "./types";

const JUCHI_THICK = "2px solid var(--gong-text2)";
const JUCHI_THIN = "0.5px solid var(--gong-border2)";

export function buildJuchiLineSets(hLine: HLineCoord[] = [], vLine: VLineCoord[] = []) {
  const hSet = new Set(hLine.map(([row, seg]) => `${row},${seg}`));
  const vSet = new Set(vLine.map(([col, seg]) => `${col},${seg}`));
  return { hSet, vSet };
}

function isThickH(hSet: Set<string>, lineRow: number, col: number): boolean {
  return hSet.has(`${lineRow},${col}`);
}

function isThickV(vSet: Set<string>, lineCol: number, row: number): boolean {
  return vSet.has(`${lineCol},${row}`);
}

export interface JuchiCellBorderStyle {
  borderTop: string;
  borderRight: string;
  borderBottom: string;
  borderLeft: string;
}

/** 根据 hLine / vLine 计算单元格边框（0-indexed r,c） */
export function getJuchiCellBorderStyle(
  r: number,
  c: number,
  rowCount: number,
  colCount: number,
  hSet: Set<string>,
  vSet: Set<string>,
): JuchiCellBorderStyle {
  const R = r + 1;
  const C = c + 1;
  return {
    borderTop: R === 1 || isThickH(hSet, R - 1, C) ? JUCHI_THICK : JUCHI_THIN,
    borderRight: C === colCount || isThickV(vSet, C, R) ? JUCHI_THICK : JUCHI_THIN,
    borderBottom: R === rowCount || isThickH(hSet, R, C) ? JUCHI_THICK : JUCHI_THIN,
    borderLeft: C === 1 || isThickV(vSet, C - 1, R) ? JUCHI_THICK : JUCHI_THIN,
  };
}

class UnionFind {
  private parent: number[];

  constructor(size: number) {
    this.parent = Array.from({ length: size }, (_, i) => i);
  }

  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }

  union(a: number, b: number): void {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent[rb] = ra;
  }
}

/** 由宫界线推导不规则宫分组，供校验使用 */
export function buildJuchiRegionsFromLines(
  rowCount: number,
  colCount: number,
  hLine: HLineCoord[] = [],
  vLine: VLineCoord[] = [],
): RegionPos[][] {
  const { hSet, vSet } = buildJuchiLineSets(hLine, vLine);
  const index = (r: number, c: number) => r * colCount + c;
  const uf = new UnionFind(rowCount * colCount);

  for (let r = 0; r < rowCount; r++) {
    for (let c = 0; c < colCount; c++) {
      const R = r + 1;
      const C = c + 1;
      if (r > 0 && !isThickH(hSet, R - 1, C)) uf.union(index(r, c), index(r - 1, c));
      if (c > 0 && !isThickV(vSet, C - 1, R)) uf.union(index(r, c), index(r, c - 1));
    }
  }

  const groups = new Map<number, RegionPos[]>();
  for (let r = 0; r < rowCount; r++) {
    for (let c = 0; c < colCount; c++) {
      const root = uf.find(index(r, c));
      if (!groups.has(root)) groups.set(root, []);
      groups.get(root)!.push([r + 1, c + 1]);
    }
  }

  return [...groups.values()];
}
