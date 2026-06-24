"use client";

import { useCallback, useEffect, useState, type ComponentType } from "react";
import { generateVariant, type VariantKind } from "@/components/gong/utils/variant-generators";
import { ActionButton } from "../gong/shared";
import { PuzzleCard } from "./GongLayout";

type VariantPuzzleCardProps<P extends Record<string, unknown>> = {
  title: string;
  kind: VariantKind;
  initialProps: P;
  Component: ComponentType<P>;
  highlight?: boolean;
  /** 是否显示变题按钮，默认 true */
  variantable?: boolean;
};

export function VariantPuzzleCard<P extends Record<string, unknown>>({
  title,
  kind,
  initialProps,
  Component,
  highlight,
  variantable = true,
}: VariantPuzzleCardProps<P>) {
  const [props, setProps] = useState<P>(initialProps);
  const [renderKey, setRenderKey] = useState(0);

  useEffect(() => {
    setProps(initialProps);
    setRenderKey((k) => k + 1);
  }, [initialProps]);

  const handleVariant = useCallback(() => {
    setProps((prev) => generateVariant(kind, prev) as P);
    setRenderKey((k) => k + 1);
  }, [kind]);

  return (
    <PuzzleCard title={title} highlight={highlight}>
      {variantable && (
        <div className="mb-3">
          <ActionButton variant="primary" onClick={handleVariant}>变题</ActionButton>
        </div>
      )}
      <Component key={renderKey} {...props} />
    </PuzzleCard>
  );
}
