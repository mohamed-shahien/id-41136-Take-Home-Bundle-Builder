import { Button } from "@/components/ui/button";
import { getResolvedLinesByGroup } from "@/features/bundle/bundle.selectors";
import type { BundleData, BundleTotals, ProductId, ResolvedBundleLine, VariantId } from "@/features/bundle/bundle.types";
import { ReviewGroup } from "./ReviewGroup";
import { ReviewTotals } from "./ReviewTotals";
import { toast } from "sonner";
import { PackageSearch } from "lucide-react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { useState, useEffect, useRef } from "react";

interface ReviewPanelProps {
  data: BundleData;
  resolvedLines: ResolvedBundleLine[];
  totals: BundleTotals;
  onQuantityChange: (productId: ProductId, variantId: VariantId, quantity: number) => void;
  onSave: () => void;
}


export function ReviewPanel({
  data,
  resolvedLines,
  totals,
  onQuantityChange,
  onSave,
}: ReviewPanelProps) {
  const hasItems = resolvedLines.length > 0;
  const [parent] = useAutoAnimate({ duration: 250, easing: "ease-out" });
  const [listRef] = useAutoAnimate({ duration: 250, easing: "ease-out" });

  const saveBtnRef = useRef<HTMLButtonElement>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setIsSaved(false);
  }, [resolvedLines]);

  useEffect(() => {
    const highlightSaveButton = () => {
      if (saveBtnRef.current) {
        saveBtnRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        saveBtnRef.current.focus();
        saveBtnRef.current.classList.add("ring-2", "ring-primary", "ring-offset-2", "bg-primary/5");
        
        setTimeout(() => {
          saveBtnRef.current?.classList.remove("ring-2", "ring-primary", "ring-offset-2", "bg-primary/5");
        }, 2000);
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isSaved && hasItems) {
        e.preventDefault();
        e.returnValue = "";

        setTimeout(() => {
          highlightSaveButton();
        }, 300);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Intercept F5 or Ctrl+R / Cmd+R
      if ((e.key === "F5") || (e.key === "r" && (e.ctrlKey || e.metaKey))) {
        if (!isSaved && hasItems) {
          e.preventDefault();
          highlightSaveButton();
        }
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSaved, hasItems]);

  return (
    <aside className="sticky top-6 h-fit p-4 rounded-xl bg-panel border-0 shadow-none">
      <div className="border-b border-line-soft/50 pb-5">
        <p className="text-[11px] font-medium text-muted uppercase mb-3">
          REVIEW
        </p>

        <h2 className="text-[20px] font-bold text-text mb-1">
          {data.reviewPanel.title}
        </h2>

        <p className="text-[13px] leading-tight text-muted pr-4">
          {data.reviewPanel.subtitle}
        </p>
      </div>

      <div ref={parent} className="relative">
        {!hasItems ? (
          <div className="py-10 text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-white text-primary border border-line-soft/50 shadow-sm">
              <PackageSearch className="size-8 text-muted-light" strokeWidth={1.5} />
            </div>

            <h3 className="text-base font-bold text-heading">
              {data.reviewPanel.emptyState.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted">
              {data.reviewPanel.emptyState.description}
            </p>
          </div>
        ) : (
          <div className="pt-3 flex flex-col gap-4" ref={listRef}>
            {data.reviewPanel.groups.map((group) => {
              const lines = getResolvedLinesByGroup(resolvedLines, group.id);
              if (lines.length === 0) return null;
              return (
                <div key={group.id}>
                  <ReviewGroup
                    group={group}
                    lines={lines}
                    currency={data.bundle.currency}
                    locale={data.bundle.locale}
                    onQuantityChange={onQuantityChange}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {hasItems && (
        <div className="animate-fade overflow-hidden">
          <ReviewTotals
            totals={totals}
            pricing={data.reviewPanel.pricing}
            financing={data.reviewPanel.financing}
            currency={data.bundle.currency}
            locale={data.bundle.locale}
          />
        </div>
      )}

      <div className="mt-1 space-y-2">
        <Button
          type="button"
          onClick={() => toast.warning("Checkout is currently disabled from this screen.")}
          className="w-full h-11 text-sm font-bold bg-primary text-white hover:text-primary relative overflow-hidden z-10 before:absolute before:-z-10 before:bg-white before:w-full before:aspect-square before:rounded-full before:transition-all before:duration-700 before:-right-full hover:before:right-0 hover:before:scale-150"
          disabled={!hasItems}
        >
          {data.reviewPanel.actions.checkoutLabel}
        </Button>

        <Button
          ref={saveBtnRef}
          type="button"
          variant="ghost"
          disabled={!hasItems}
          onClick={() => {
            onSave();
            setIsSaved(true);
            toast.success("Bundle saved for later!");
          }}
          className="w-full text-center text-xs font-bold text-muted underline hover:text-slate-900 transition disabled:pointer-events-none disabled:opacity-50"
        >
          {data.reviewPanel.actions.saveLabel}
        </Button>
      </div>
    </aside>
  );
}