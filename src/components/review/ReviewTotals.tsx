import type {
  BundleTotals,
  ReviewPanelConfig,
} from "@/features/bundle/bundle.types";
import { formatMoney } from "@/utils/format-money";
import { getFinancingAmount } from "@/utils/pricing";
import { TruckElectric } from "lucide-react";
import { Price } from "@/components/ui/Price";

interface ReviewTotalsProps {
  totals: BundleTotals;
  pricing: ReviewPanelConfig["pricing"];
  financing: ReviewPanelConfig["financing"];
  currency: string;
  locale: string;
}

function GuaranteeSeal() {
  return (
    <div className="relative size-[78px] shrink-0 select-none flex items-center justify-center">
      <img src="/Satisfaction Badge-05 1.svg" alt="100% Wyze Guarantee" className="absolute inset-0 size-full object-contain" />
    </div>
  );
}


export function ReviewTotals({
  totals,
  pricing,
  financing,
  currency,
  locale,
}: ReviewTotalsProps) {
  const financingAmount = getFinancingAmount(totals.subtotal);

  const formattedFinancingAmount = formatMoney(financingAmount, {
    currency,
    locale,
  });



  return (
    <div>
      {/* Shipping Row */}
      <div className="flex items-center gap-3 py-3">
        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded bg-white">
          <TruckElectric className="size-7 text-success" strokeWidth={2} />
        </div>

        <div className="flex-1 min-w-0 pr-2">
          <h3 className="truncate text-[13px] font-medium text-heading">
            Fast Shipping
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-4">
          <div className="flex flex-col items-end text-right shrink-0">
            <span className="text-[11px] font-medium text-muted-light line-through leading-none mb-0.5">
              $5.99
            </span>
            <span className="text-[13px] font-semibold leading-none text-primary tabular-nums uppercase">
              FREE
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <GuaranteeSeal />

        <div className="flex flex-col items-end text-right overflow-hidden relative">
          <div className="relative min-h-6">
            <div key={financingAmount} className="animate-fade-scale rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-white mb-2 inline-block">
              {financing.labelTemplate.replace("{amount}", formattedFinancingAmount)}
            </div>
          </div>

          <div className="flex items-baseline justify-end gap-2 relative w-full">
            {totals.hasSavings && (
              <Price
                amount={totals.compareSubtotal}
                currency={currency}
                locale={locale}
                className="text-sm font-medium text-muted-light line-through overflow-hidden whitespace-nowrap tabular-nums"
              />
            )}

            <Price
              amount={totals.subtotal}
              currency={currency}
              locale={locale}
              className="text-3xl font-extrabold text-primary leading-none whitespace-nowrap tabular-nums"
            />
          </div>
        </div>
      </div>

      {totals.hasSavings && (
          <div key={totals.savings} className="animate-fade-scale text-center text-[12px] font-semibold text-success pt-3 tabular-nums">
            {pricing.savingsTemplate.replace(
              "{amount}",
              formatMoney(totals.savings, { currency, locale }),
            )}
          </div>
      )}
    </div>
  );
}