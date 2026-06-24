"use client";

import { useCallback, useMemo, useState, type ComponentType } from "react";
import {
  formatComponentUsage,
  parseDemoPropAttributes,
  serializeDemoPropAttributes,
} from "@/components/gong/utils/format-demo-props";
import { generateVariant, type VariantKind } from "@/components/gong/utils/variant-generators";
import { ActionButton } from "../gong/shared";
import { PuzzleCard } from "./GongLayout";

type DemoExampleProps<P extends Record<string, unknown>> = {
  title: string;
  componentName: string;
  Component: ComponentType<P>;
  props: P;
  highlight?: boolean;
  /** 传入玩法类型时显示「变题」按钮 */
  variantKind?: VariantKind;
};

export function DemoExample<P extends Record<string, unknown>>({
  title,
  componentName,
  Component,
  props: defaultProps,
  highlight,
  variantKind,
}: DemoExampleProps<P>) {
  const defaultAttrText = useMemo(() => serializeDemoPropAttributes(defaultProps), [defaultProps]);
  const [attrText, setAttrText] = useState(defaultAttrText);
  const [appliedProps, setAppliedProps] = useState<P>(defaultProps);
  const [renderKey, setRenderKey] = useState(0);
  const [parseError, setParseError] = useState("");
  const [dirty, setDirty] = useState(false);

  const jsxCode = formatComponentUsage(componentName, appliedProps);

  const apply = useCallback(() => {
    try {
      const parsed = parseDemoPropAttributes(attrText) as P;
      setAppliedProps(parsed);
      setRenderKey((k) => k + 1);
      setParseError("");
      setDirty(false);
    } catch (e) {
      setParseError(e instanceof Error ? e.message : "入参解析失败");
    }
  }, [attrText]);

  const reset = useCallback(() => {
    setAttrText(defaultAttrText);
    setAppliedProps(defaultProps);
    setRenderKey((k) => k + 1);
    setParseError("");
    setDirty(false);
  }, [defaultAttrText, defaultProps]);

  const handleVariant = useCallback(() => {
    if (!variantKind) return;
    const next = generateVariant(variantKind, appliedProps) as P;
    setAppliedProps(next);
    setAttrText(serializeDemoPropAttributes(next));
    setRenderKey((k) => k + 1);
    setParseError("");
    setDirty(false);
  }, [variantKind, appliedProps]);

  return (
    <PuzzleCard title={title} highlight={highlight}>
      <div className="mb-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--gong-text3)]">调试入参（JSX 属性）</span>
          <div className="flex flex-wrap gap-2">
            {variantKind && (
              <ActionButton variant="primary" onClick={handleVariant}>
                变题
              </ActionButton>
            )}
            <ActionButton variant="primary" onClick={apply}>
              应用
            </ActionButton>
            <ActionButton onClick={reset}>重置</ActionButton>
          </div>
        </div>
        <textarea
          value={attrText}
          onChange={(e) => {
            setAttrText(e.target.value);
            setDirty(true);
            if (parseError) setParseError("");
          }}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              apply();
            }
          }}
          spellCheck={false}
          placeholder={"rows={[4]}\nhIneq={[[1,2,'<'],[2,3,'>']]}\ncells={[[2,1,2]]}"}
          rows={Math.min(20, Math.max(6, attrText.split("\n").length + 1))}
          className="w-full resize-y rounded-lg border border-[var(--gong-border)] bg-[var(--gong-bg)] p-3 font-mono text-xs leading-relaxed text-[var(--gong-text)] outline-none focus:border-[var(--gong-accent)]"
        />
        {parseError ? (
          <p className="text-xs font-medium text-[var(--gong-coral)]">{parseError}</p>
        ) : dirty ? (
          <p className="text-xs text-[var(--gong-text3)]">已修改，点击「应用」或按 Ctrl/Cmd+Enter 预览</p>
        ) : null}
      </div>

      <details className="mb-4 group" open>
        <summary className="cursor-pointer text-xs font-medium text-[var(--gong-text3)] hover:text-[var(--gong-text)]">
          完整 JSX
        </summary>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-[var(--gong-border)] bg-[var(--gong-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--gong-text2)]">
          {jsxCode}
        </pre>
      </details>

      <Component key={renderKey} {...appliedProps} />
    </PuzzleCard>
  );
}
