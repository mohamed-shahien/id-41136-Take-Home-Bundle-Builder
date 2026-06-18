import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { BundleProduct, BundleState, BundleStep, VariantId } from "@/features/bundle/bundle.types";
import { ProductGrid } from "./ProductGrid";
import { StepHeader } from "./StepHeader";

interface StepAccordionProps {
  step: BundleStep;
  products: BundleProduct[];
  state: BundleState;
  isOpen: boolean;
  currency: string;
  locale: string;
  onToggle: () => void;
  onNext?: () => void;
  onVariantChange: (productId: BundleProduct["id"], variantId: VariantId) => void;
  onQuantityChange: (productId: BundleProduct["id"], variantId: VariantId, quantity: number) => void;
}

export function StepAccordion({ step, products, state, isOpen, currency, locale, onToggle, onNext, onVariantChange, onQuantityChange }: StepAccordionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);

  useEffect(() => {
    if (contentRef.current) setH(contentRef.current.scrollHeight);
  }, [isOpen, products, state]);

  const selectedCount = state.lines.reduce((t, line) => {
    return products.some((p) => p.id === line.productId) ? t + line.quantity : t;
  }, 0);

  return (
    <section>
      <StepHeader step={step} isOpen={isOpen} selectedCount={selectedCount} onToggle={onToggle} />
      <div
        ref={contentRef}
        style={{ maxHeight: isOpen ? `${h}px` : "0px", opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden transition-all duration-300 ease-in-out"
      >
        <div className="rounded-b-md bg-panel p-4">
          <ProductGrid products={products} state={state} currency={currency} locale={locale} onVariantChange={onVariantChange} onQuantityChange={onQuantityChange} />
          {onNext && (
            <div className="mt-4 flex justify-center">
              <Button type="button" variant="outline" className="rounded-md border-primary text-primary font-normal px-10 py-5 relative overflow-hidden bg-transparent hover:bg-transparent hover:text-white z-10 before:absolute before:-z-10 before:bg-primary before:w-full before:aspect-square before:rounded-full before:transition-all before:duration-700 before:-right-full hover:before:right-0 hover:before:scale-150" onClick={onNext}>
                {step.nextLabel}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}