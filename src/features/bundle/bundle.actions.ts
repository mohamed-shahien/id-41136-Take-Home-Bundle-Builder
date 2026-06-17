import type { BundleState, ProductId, StepId, VariantId } from "./bundle.types";

export type BundleAction =
  | {
      type: "SET_ACTIVE_STEP";
      payload: {
        stepId: StepId | null;
      };
    }
  | {
      type: "SET_ACTIVE_VARIANT";
      payload: {
        productId: ProductId;
        variantId: VariantId;
      };
    }
  | {
      type: "SET_LINE_QUANTITY";
      payload: {
        productId: ProductId;
        variantId: VariantId;
        quantity: number;
      };
    }
  | {
      type: "REMOVE_LINE";
      payload: {
        productId: ProductId;
        variantId: VariantId;
      };
    }
  | {
      type: "RESET_BUNDLE";
    }
  | {
      type: "HYDRATE_BUNDLE";
      payload: {
        state: BundleState;
      };
    };