import type {
  BundleData,
  BundleLine,
  BundleProduct,
  BundleState,
  ProductId,
  ResolvedBundleLine,
  ReviewGroupId,
  StepId,
  VariantId,
} from "./bundle.types";

export function getProductById(
  data: BundleData,
  productId: ProductId,
): BundleProduct | undefined {
  return data.products.find((product) => product.id === productId);
}

export function getVariantById(
  product: BundleProduct,
  variantId: VariantId,
) {
  return product.variants.find((variant) => variant.id === variantId);
}

export function getProductsByStepId(
  data: BundleData,
  stepId: StepId,
): BundleProduct[] {
  const step = data.steps.find((item) => item.id === stepId);

  if (!step) {
    return [];
  }

  return step.productIds
    .map((productId) => getProductById(data, productId))
    .filter((product): product is BundleProduct => Boolean(product));
}

export function getActiveVariantId(
  state: BundleState,
  product: BundleProduct,
): VariantId {
  return state.activeVariants[product.id] ?? product.defaultVariantId;
}

export function getLineQuantity(
  state: BundleState,
  productId: ProductId,
  variantId: VariantId,
): number {
  const line = state.lines.find(
    (item) => item.productId === productId && item.variantId === variantId,
  );

  return line?.quantity ?? 0;
}

export function getResolvedBundleLines(
  data: BundleData,
  lines: BundleLine[],
): ResolvedBundleLine[] {
  return lines
    .map((line): ResolvedBundleLine | null => {
      const product = getProductById(data, line.productId);

      if (!product) {
        return null;
      }

      const variant = getVariantById(product, line.variantId);

      if (!variant) {
        return null;
      }

      const unitPrice = variant.price;
      const unitCompareAtPrice = variant.compareAtPrice;
      const lineTotal = unitPrice * line.quantity;
      const lineCompareTotal = (unitCompareAtPrice ?? unitPrice) * line.quantity;

      return {
        id: `${line.productId}:${line.variantId}`,
        productId: line.productId,
        variantId: line.variantId,
        reviewGroupId: product.reviewGroupId,
        title: product.title,
        variantLabel: variant.label,
        image: variant.image || product.image,
        quantity: line.quantity,
        unitPrice,
        unitCompareAtPrice,
        lineTotal,
        lineCompareTotal,
        billingCycle: product.billingCycle,
        quantityEnabled: product.rules.quantityEnabled,
        includeInTotal: product.rules.includeInTotal,
        includeInSavings: product.rules.includeInSavings,
      };
    })
    .filter((line): line is ResolvedBundleLine => Boolean(line));
}

export function getResolvedLinesByGroup(
  resolvedLines: ResolvedBundleLine[],
  groupId: ReviewGroupId,
): ResolvedBundleLine[] {
  return resolvedLines.filter((line) => line.reviewGroupId === groupId);
}

export function getBundleTotals(resolvedLines: ResolvedBundleLine[]) {
  const subtotal = resolvedLines.reduce((total, line) => {
    if (!line.includeInTotal) {
      return total;
    }

    return total + line.lineTotal;
  }, 0);

  const compareSubtotal = resolvedLines.reduce((total, line) => {
    if (!line.includeInTotal) {
      return total;
    }

    if (!line.includeInSavings) {
      return total + line.lineTotal;
    }

    return total + line.lineCompareTotal;
  }, 0);

  const savings = Math.max(compareSubtotal - subtotal, 0);

  return {
    subtotal,
    compareSubtotal,
    savings,
    hasSavings: savings > 0,
  };
}

export function hasSelectedLines(state: BundleState): boolean {
  return state.lines.length > 0;
}

export function isProductSelected(
  state: BundleState,
  productId: ProductId,
): boolean {
  return state.lines.some((line) => line.productId === productId);
}