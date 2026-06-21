import type { ProductVariant, VariantId } from "@/features/bundle/bundle.types";
import { cn } from "@/utils/utils";

interface VariantSelectorProps {
  optionName: string | null;
  variants: ProductVariant[];
  value: VariantId;
  className?: string;
  onChange: (variantId: VariantId) => void;
}

export function VariantSelector({
  variants,
  value,
  className,
  onChange,
}: VariantSelectorProps) {
  if (variants.length <= 1) {
    return null;
  }

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {variants.map((variant) => {
        const isActive = variant.id === value;

        return (
          <button
            key={variant.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(variant.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xs border px-1 py-0.5 font-bold transition-colors",
              isActive
                ? "border-success bg-[#f2fcf9] text-heading"
                : "border-line-soft bg-white text-heading hover:border-success/50",
            )}
          >
            {variant.image && (
              <img
                src={variant.image}
                alt={variant.label}
                className="size-[22px] rounded-full object-contain"
              />
            )}
            <span className="text-[10px]">{variant.label}</span>
          </button>
        );
      })}
    </div>
  );
}