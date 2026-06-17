import { Minus, Plus } from "lucide-react";
import { cn } from "@/utils/utils";

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  className?: string;
  inReview?: boolean;
  onChange: (nextValue: number) => void;
}

export function QuantityStepper({
  value,
  min = 0,
  max = 99,
  disabled = false,
  className,
  inReview = false,
  onChange,
}: QuantityStepperProps) {
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && value < max;

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <button
        type="button"
        disabled={!canDecrease}
        aria-label="Decrease quantity"
        onClick={() => canDecrease && onChange(value - 1)}
        className={cn(
          "flex size-[20px] shrink-0 items-center justify-center rounded-xs transition-colors",
          canDecrease
            ? inReview ? "border-2 border-white bg-white text-muted hover:text-muted" : "border-2 border-line-soft bg-white text-line-soft opacity-60 cursor-not-allowed"
            : inReview ? "border-2 border-line-soft bg-white text-line-soft opacity-60 cursor-not-allowed" : "border-2 border-line-soft bg-white text-line-soft opacity-60 cursor-not-allowed"
        )}
      >
        <Minus className="size-3" strokeWidth={3} />
      </button>

      <div className="relative inline-flex items-center justify-center min-w-6">
        <span key={value} className="animate-fade-scale inline-block text-center text-[16px] font-semibold tabular-nums text-heading leading-none">
          {value}
        </span>
      </div>

      <button
        type="button"
        disabled={!canIncrease}
        aria-label="Increase quantity"
        onClick={() => canIncrease && onChange(value + 1)}
        className={cn(
          "flex size-[20px] shrink-0 items-center justify-center rounded-xs transition-colors",
          canIncrease
            ? inReview ? "border-2 border-white bg-white text-muted  hover:text-muted" : "bg-slate-100 text-heading hover:bg-slate-200"
            : inReview ? "border-2 border-line-soft bg-white text-line-soft opacity-60 cursor-not-allowed" : "border-2 border-line-soft bg-white text-line-soft opacity-60 cursor-not-allowed"
        )}
      >
        <Plus className="size-3" strokeWidth={3} />
      </button>
    </div>
  );
}