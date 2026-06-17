import type { BundleLine, ProductId, VariantId } from "@/features/bundle/bundle.types";

export function getCartLineId(
  productId: ProductId,
  variantId: VariantId,
): string {
  return `${productId}:${variantId}`;
}

export function isSameCartLine(
  line: BundleLine,
  productId: ProductId,
  variantId: VariantId,
): boolean {
  return line.productId === productId && line.variantId === variantId;
}

export function findCartLine(
  lines: BundleLine[],
  productId: ProductId,
  variantId: VariantId,
): BundleLine | undefined {
  return lines.find((line) => isSameCartLine(line, productId, variantId));
}

export function removeCartLine(
  lines: BundleLine[],
  productId: ProductId,
  variantId: VariantId,
): BundleLine[] {
  return lines.filter((line) => !isSameCartLine(line, productId, variantId));
}

export function upsertCartLine(
  lines: BundleLine[],
  nextLine: BundleLine,
): BundleLine[] {
  const lineExists = findCartLine(
    lines,
    nextLine.productId,
    nextLine.variantId,
  );

  if (!lineExists) {
    return [...lines, nextLine];
  }

  return lines.map((line) =>
    isSameCartLine(line, nextLine.productId, nextLine.variantId)
      ? nextLine
      : line,
  );
}