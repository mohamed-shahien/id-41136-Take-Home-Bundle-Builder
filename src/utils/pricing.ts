export function roundMoney(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

export function getLineTotal(unitPrice: number, quantity: number): number {
  return roundMoney(unitPrice * quantity);
}

export function getCompareLineTotal(
  unitPrice: number,
  compareAtPrice: number | null,
  quantity: number,
): number {
  const safeCompareAtPrice = compareAtPrice ?? unitPrice;

  return roundMoney(safeCompareAtPrice * quantity);
}

export function getSavingsAmount(
  compareTotal: number,
  currentTotal: number,
): number {
  return roundMoney(Math.max(compareTotal - currentTotal, 0));
}

export function hasSavings(
  compareAtPrice: number | null,
  currentPrice: number,
): boolean {
  return compareAtPrice !== null && compareAtPrice > currentPrice;
}

export function getFinancingAmount(
  total: number,
  installmentsCount = 4,
): number {
  if (installmentsCount <= 0) {
    return total;
  }

  return roundMoney(total / installmentsCount);
}