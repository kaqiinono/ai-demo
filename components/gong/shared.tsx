"use client";

import { GONG_COLORS } from "@/lib/gong/constants";

interface ColorPaletteProps {
  items: { key: string | number; label: string | number; colorIndex: number }[];
  selected: string | number | null;
  onSelect: (key: string | number) => void;
}

export function ColorPalette({ items, selected, onSelect }: ColorPaletteProps) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <span className="text-xs text-[var(--gong-text3)]">选择数字：</span>
      {items.map(({ key, label, colorIndex }) => {
        const col = GONG_COLORS[colorIndex % GONG_COLORS.length];
        const isSelected = selected === key;
        return (
          <button
            key={String(key)}
            type="button"
            onClick={() => onSelect(key)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 text-base font-bold transition-transform"
            style={{
              background: col.bg,
              borderColor: isSelected ? "var(--gong-text)" : col.border,
              color: col.text,
              transform: isSelected ? "scale(1.12)" : undefined,
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function ResultMessage({ message, type }: { message: string; type?: "ok" | "err" | "" }) {
  if (!message) return <div className="mt-2 min-h-[18px]" />;
  return (
    <p
      className={`mt-2 min-h-[18px] text-sm font-medium ${
        type === "ok" ? "text-[var(--gong-accent)]" : type === "err" ? "text-[var(--gong-coral)]" : ""
      }`}
    >
      {message}
    </p>
  );
}

export function ActionButton({
  children,
  onClick,
  variant = "default",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "primary" | "danger";
}) {
  const cls =
    variant === "primary"
      ? "bg-[var(--gong-accent)] text-white border-[var(--gong-accent)] hover:opacity-90"
      : variant === "danger"
        ? "text-[var(--gong-coral)]"
        : "hover:bg-[var(--gong-bg3)]";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[10px] border border-[var(--gong-border2)] bg-[var(--gong-bg)] px-4 py-1.5 text-sm ${cls}`}
    >
      {children}
    </button>
  );
}
