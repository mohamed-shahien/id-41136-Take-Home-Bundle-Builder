import { ProductCard } from "./ProductCard";
import { getActiveVariantId, getLineQuantity } from "@/features/bundle/bundle.selectors";
import type { BundleProduct, BundleState, VariantId } from "@/features/bundle/bundle.types";

interface ProductGridProps {
  products: BundleProduct[];
  state: BundleState;
  currency: string;
  locale: string;
  onVariantChange: (productId: BundleProduct["id"], variantId: VariantId) => void;
  onQuantityChange: (productId: BundleProduct["id"], variantId: VariantId, quantity: number) => void;
}

export function ProductGrid({
  products,
  state,
  currency,
  locale,
  onVariantChange,
  onQuantityChange,
}: ProductGridProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {products.map((product) => {
        const activeVariantId = getActiveVariantId(state, product);
        const quantity = getLineQuantity(state, product.id, activeVariantId);

        return (
          <div key={product.id} className="w-full sm:w-[calc(50%-0.5rem)]">
            <ProductCard
              product={product}
              currency={currency}
              locale={locale}
              activeVariantId={activeVariantId}
              quantity={quantity}
              onVariantChange={(variantId) => onVariantChange(product.id, variantId)}
              onQuantityChange={(q) => onQuantityChange(product.id, activeVariantId, q)}
            />
          </div>
        );
      })}
    </div>
  );
}