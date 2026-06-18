export type CurrencyCode = "USD";
export type LocaleCode = "en-US";

export type StepId = "cameras" | "plans" | "sensors" | "protection";
export type ReviewGroupId = StepId | "shipping";

export type ProductId = `prod-${string}`;
export type VariantId = string;
export type Sku = string;

export type SelectionMode = "single" | "multiple";
export type ProductType = "physical" | "subscription" | "service";
export type BillingCycle = "mo";

export interface BundleConfig {
  id: string;
  title: string;
  currency: CurrencyCode;
  locale: LocaleCode;
  storageKey: string;
}

export interface BundleStep {
  id: StepId;
  order: number;
  title: string;
  icon: string;
  selectionMode: SelectionMode;
  minSelected: number;
  nextLabel: string;
  productIds: ProductId[];
}

export interface ProductVariant {
  id: VariantId;
  sku: Sku;
  label: string;
  image: string;
  swatch: string | null;
  price: number;
  compareAtPrice: number | null;
}

export interface ProductRules {
  quantityEnabled: boolean;
  minQuantity: number;
  maxQuantity: number;
  required: boolean;
  includeInTotal: boolean;
  includeInSavings: boolean;
}

export interface BundleProduct {
  id: ProductId;
  stepId: StepId;
  reviewGroupId: ReviewGroupId;
  type: ProductType;
  title: string;
  description: string;
  image: string;
  badge: string | null;
  learnMoreUrl: string;
  billingCycle?: BillingCycle;
  optionName: string | null;
  defaultVariantId: VariantId;
  showVariantSelector: boolean;
  variants: ProductVariant[];
  rules: ProductRules;
}

export interface ReviewPanelGroup {
  id: StepId;
  label: string;
}

export interface ReviewPanelConfig {
  title: string;
  subtitle: string;
  emptyState: {
    title: string;
    description: string;
  };
  groups: ReviewPanelGroup[];
  shipping: {
    productId: ProductId;
    label: string;
    freeLabel: string;
  };
  guarantee: {
    title: string;
    description: string;
    image: string;
  };
  pricing: {
    compareTotalLabel: string;
    totalLabel: string;
    savingsTemplate: string;
    subscriptionSuffix: string;
  };
  financing: {
    labelTemplate: string;
  };
  actions: {
    checkoutLabel: string;
    saveLabel: string;
  };
}

export interface BundleLine {
  productId: ProductId;
  variantId: VariantId;
  quantity: number;
}

export interface BundleState {
activeStepId: StepId | null;
  activeVariants: Partial<Record<ProductId, VariantId>>;
  lines: BundleLine[];
}

export interface BundleData {
  bundle: BundleConfig;
  steps: BundleStep[];
  products: BundleProduct[];
  reviewPanel: ReviewPanelConfig;
  initialState: BundleState;
}

export interface ResolvedBundleLine {
  id: string;
  productId: ProductId;
  variantId: VariantId;
  reviewGroupId: ReviewGroupId;
  title: string;
  variantLabel: string;
  image: string;
  quantity: number;
  unitPrice: number;
  unitCompareAtPrice: number | null;
  lineTotal: number;
  lineCompareTotal: number;
  billingCycle?: BillingCycle;
  quantityEnabled: boolean;
  includeInTotal: boolean;
  includeInSavings: boolean;
}

export interface BundleTotals {
  subtotal: number;
  compareSubtotal: number;
  savings: number;
  hasSavings: boolean;
}