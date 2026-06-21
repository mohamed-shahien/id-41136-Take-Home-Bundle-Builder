import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import type { BundleProduct, VariantId } from "@/features/bundle/bundle.types";
import { cn } from "@/utils/utils";
import { QuantityStepper } from "./QuantityStepper";
import { VariantSelector } from "./VariantSelector";

interface ProductCardProps {
  product: BundleProduct;
  currency: string;
  locale: string;
  activeVariantId: VariantId;
  quantity: number;
  className?: string;
  onVariantChange: (variantId: VariantId) => void;
  onQuantityChange: (quantity: number) => void;
}

export function ProductCard({
  product,
  currency,
  locale,
  activeVariantId,
  quantity,
  className,
  onVariantChange,
  onQuantityChange,
}: ProductCardProps) {
  const activeVariant =
    product.variants.find((v) => v.id === activeVariantId) ??
    product.variants[0];

  const isSelected = quantity > 0;
  const priceSuffix = product.billingCycle
    ? `/${product.billingCycle}`
    : undefined;

  return (
    <article
      className={cn(
        "flex gap-3 sm:gap-4 rounded-md border bg-white p-2.5 transition-all duration-200",
        isSelected
          ? "border-primary ring-1 ring-primary"
          : "border-line-soft",
        className,
      )}
    >
      {/* Image */}
      <div className="relative w-[80px] sm:w-[110px] shrink-0 flex items-center justify-center">
        {product.badge && (
          <Badge className="absolute -left-1 -top-1 z-10 bg-primary hover:bg-primary text-white font-normal px-1.5 py-0.5 text-xs rounded-md">
            {product.badge}
          </Badge>
        )}
        <img
          src={product.image}
          alt={product.title}
          className="w-full object-contain"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder.svg";
          }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col min-w-0 gap-2">
        <h3 className="text-sm font-bold text-heading leading-tight line-clamp-1">
          {product.title}
        </h3>

        <p className="text-xs leading-relaxed text-muted line-clamp-3">
          {product.description}{" "}
          <a
            href={product.learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-semibold text-blue-600 underline hover:text-blue-800 inline"
          >
            Learn More
          </a>
        </p>
        {product.showVariantSelector && (
          <VariantSelector
            optionName={product.optionName}
            variants={product.variants}
            value={activeVariant.id}
            onChange={onVariantChange}
            className=" "
          />
        )}

        {/* Bottom row: quantity + price */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <QuantityStepper
            value={quantity}
            min={product.rules.minQuantity}
            max={product.rules.maxQuantity}
            onChange={onQuantityChange}
          />

          <div className="flex flex-col items-end shrink-0 relative">
            {activeVariant.compareAtPrice && (
              <Price
                key={`compare-${activeVariant.compareAtPrice * Math.max(1, quantity)}`}
                amount={activeVariant.compareAtPrice * Math.max(1, quantity)}
                currency={currency}
                locale={locale}
                suffix={priceSuffix}
                className="text-[var(--color-danger)] line-through"
              />
            )}
            <Price
              key={`price-${activeVariant.price * Math.max(1, quantity)}`}
              amount={activeVariant.price * Math.max(1, quantity)}
              currency={currency}
              locale={locale}
              suffix={priceSuffix}
              className="text-heading"
            />
          </div>
        </div>
      </div>
    </article>
  );
}