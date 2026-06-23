/** 1-indexed coordinate: [row, col, value] */
export type CellCoord = [number, number, number];

export interface ShulianProps {
  rows: number;
  cols: number;
  /** 坐标值 [行, 列, 数字]，行列从 1 开始 */
  cells: CellCoord[];
  onComplete?: (correct: boolean) => void;
}

export interface ShufangProps {
  rows: number;
  cols: number;
  cells: CellCoord[];
  onCheck?: (correct: boolean) => void;
}

export interface BridgeIsland {
  /** 1-indexed row */
  row: number;
  /** 1-indexed col */
  col: number;
  bridges: number;
}

export interface ShuqiaoProps {
  rows: number;
  cols: number;
  /** 坐标值 [行, 列, 桥数]，行列从 1 开始；检查答案时验证每个岛连线数与数字一致 */
  cells: CellCoord[];
  onCheck?: (correct: boolean) => void;
}

export type InequalityOp = "<" | ">" | null;

/** [行, 列, 符号] 从 1 开始；hIneq 表示该行第 col 根横线，vIneq 表示旋转 90° 后该行第 col 根横线 */
export type IneqCoord = [number, number, InequalityOp];

/** [行数] 或 [行数, 列数]；列数省略时取行数（如 [3] 表示 3×3） */
export type BudengGridSize = [number, number?];

export interface BudengSudokuProps {
  rows: BudengGridSize;
  /** 水平线：[行, 第几根横线, 符号]，横线位于第 col 列与第 col+1 列之间 */
  hIneq?: IneqCoord[];
  /** 竖线（旋转坐标）：棋盘顺时针旋转 90° 后的 [行, 第几根横线, 符号] */
  vIneq?: IneqCoord[];
  /** 已知数字 [行, 列, 值]，行列从 1 开始 */
  cells?: CellCoord[];
  onCheck?: (correct: boolean) => void;
}

export interface ChangguiSudokuProps {
  /** [行数] 或 [行数, 列数]；列数省略时取行数 */
  rows: BudengGridSize;
  /** 已知数字 [行, 列, 值]，行列从 1 开始 */
  cells?: CellCoord[];
  onCheck?: (correct: boolean) => void;
}

export interface DuijiaoxianSudokuProps {
  /** [行数] 或 [行数, 列数]；列数省略时取行数 */
  rows: BudengGridSize;
  /** 已知数字 [行, 列, 值]，行列从 1 开始 */
  cells?: CellCoord[];
  onCheck?: (correct: boolean) => void;
}

/** [行, 第几根线段] 第 row 条横线（第 row 行与第 row+1 行之间）的第 seg 段为宫界 */
export type HLineCoord = [number, number];

/** [列, 第几根线段] 第 col 条竖线（第 col 列与第 col+1 列之间）的第 seg 段为宫界 */
export type VLineCoord = [number, number];

/** 区域坐标 [行, 列]，从 1 开始（内部推导宫格用） */
export type RegionPos = readonly [number, number];

export interface JuchiSudokuProps {
  /** [行数] 或 [行数, 列数]；列数省略时取行数 */
  rows: BudengGridSize;
  /** 已知数字 [行, 列, 值]，行列从 1 开始 */
  cells?: CellCoord[];
  /** 宫界横线：[行, 第几根线段] */
  hLine?: HLineCoord[];
  /** 宫界竖线：[列, 第几根线段] */
  vLine?: VLineCoord[];
  onCheck?: (correct: boolean) => void;
}

export interface WumaSudokuProps {
  given: CellCoord[];
  answer?: number[][];
  onCheck?: (correct: boolean) => void;
}

/** 窗口起始坐标 [行, 列]，从 1 开始 */
export type ChuangkouWindowPos = readonly [number, number];

/** [起始坐标列表, 窗口尺寸]；尺寸省略列时取行（如 [3] 表示 3×3） */
export type ChuangkouWindowConfig = readonly [readonly ChuangkouWindowPos[], BudengGridSize];

export interface ChuangkouSudokuProps {
  /** [行数] 或 [行数, 列数]；列数省略时取行数 */
  rows: BudengGridSize;
  /** 已知数字 [行, 列, 值]，行列从 1 开始 */
  cells?: CellCoord[];
  /** 窗口区域：起始坐标 + 窗口尺寸 */
  window: ChuangkouWindowConfig;
  onCheck?: (correct: boolean) => void;
}
