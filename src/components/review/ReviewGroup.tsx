import type {
  ResolvedBundleLine,
  ReviewPanelGroup,
} from "@/features/bundle/bundle.types";

import { ReviewLineItem } from "./ReviewLineItem";

interface ReviewGroupProps {
  group: ReviewPanelGroup;
  lines: ResolvedBundleLine[];
  currency: string;
  locale: string;
  onQuantityChange: (
    productId: ResolvedBundleLine["productId"],
    variantId: ResolvedBundleLine["variantId"],
    quantity: number,
  ) => void;
}

import { useAutoAnimate } from "@formkit/auto-animate/react";

export function ReviewGroup({
  group,
  lines,
  currency,
  locale,
  onQuantityChange,
}: ReviewGroupProps) {
  const [parent] = useAutoAnimate({ duration: 250, easing: "ease-out" });


  return (
    <section className="mt-4 first:mt-0">
      <h3 className="mb-0 text-xs font-normal uppercase text-muted-light">
        {group.label}
      </h3>

      <div className="flex flex-col relative" ref={parent}>
        {lines.map((line) => (
          <div key={line.id}>
            <ReviewLineItem
              line={line}
              currency={currency}
              locale={locale}
              onQuantityChange={(quantity) => {
                onQuantityChange(line.productId, line.variantId, quantity);
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}