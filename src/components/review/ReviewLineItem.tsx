import { QuantityStepper } from "../builder/QuantityStepper";
import { Price } from "@/components/ui/Price";
import type { ResolvedBundleLine } from "@/features/bundle/bundle.types";
import { cn } from "@/utils/utils";

interface ReviewLineItemProps {
  line: ResolvedBundleLine;
  currency: string;
  locale: string;
  onQuantityChange: (quantity: number) => void;
}

export function ReviewLineItem({
  line,
  currency,
  locale,
  onQuantityChange,
}: ReviewLineItemProps) {
  const priceSuffix = line.billingCycle ? `/${line.billingCycle}` : undefined;
  const canChangeQuantity = line.quantity > 0;

  return (
    <div className="flex items-center gap-3 py-3 border-b border-line-soft/50">
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded bg-white">
        <img
          src={line.image}
          alt={line.title}
          className="size-full object-contain p-1"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/placeholder.svg";
          }}
        />
      </div>

      <div className="flex-1 min-w-0 pr-2">
        <h3 className="truncate text-[13px] font-medium text-heading">
          {line.title}
        </h3>
      </div>

      <div className="shrink-0 flex items-center gap-4">
        <QuantityStepper
          value={line.quantity}
          inReview={true}
          min={0}
          max={99}
          disabled={!canChangeQuantity}
          onChange={onQuantityChange}
        />

        <div className="flex flex-col items-end text-right shrink-0">
          {line.lineCompareTotal > line.lineTotal && (
            <Price
              key={`compare-${line.lineCompareTotal}`}
              amount={line.lineCompareTotal}
              currency={currency}
              locale={locale}
              suffix={priceSuffix}
              className="text-[11px] font-medium text-muted-light line-through leading-none mb-0.5"
            />
          )}

          <Price
            key={`total-${line.lineTotal}`}
            amount={line.lineTotal}
            currency={currency}
            locale={locale}
            suffix={priceSuffix}
            className={cn(
              "text-[13px] font-semibold leading-none",
              line.lineCompareTotal > line.lineTotal || line.lineTotal === 0
                ? "text-primary"
                : "text-heading"
            )}
          />
        </div>
      </div>
    </div>
  );
}