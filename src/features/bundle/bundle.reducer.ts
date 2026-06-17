import bundleData from "@/data/bundle-data.json";
import { removeCartLine, upsertCartLine } from "@/utils/cart-line";

import type { BundleAction } from "./bundle.actions";
import type {
  BundleData,
  BundleLine,
  BundleProduct,
  BundleState,
  BundleStep,
  ProductId,
} from "./bundle.types";

const data = bundleData as BundleData;

export const initialBundleState: BundleState = data.initialState;

function findProduct(productId: ProductId): BundleProduct | undefined {
  return data.products.find((product) => product.id === productId);
}

function findStepByProduct(product: BundleProduct): BundleStep | undefined {
  return data.steps.find((step) => step.id === product.stepId);
}

function clampQuantity(quantity: number, product: BundleProduct): number {
  const safeQuantity = Math.max(0, Math.floor(quantity));

  return Math.min(
    Math.max(safeQuantity, product.rules.minQuantity),
    product.rules.maxQuantity,
  );
}

function removeLinesByStep(
  lines: BundleLine[],
  stepId: BundleProduct["stepId"],
): BundleLine[] {
  return lines.filter((line) => {
    const product = findProduct(line.productId);

    return product?.stepId !== stepId;
  });
}

export function bundleReducer(
  state: BundleState,
  action: BundleAction,
): BundleState {
  switch (action.type) {
    case "SET_ACTIVE_STEP": {
      return {
        ...state,
        activeStepId: action.payload.stepId,
      };
    }

    case "SET_ACTIVE_VARIANT": {
      const { productId, variantId } = action.payload;

      return {
        ...state,
        activeVariants: {
          ...state.activeVariants,
          [productId]: variantId,
        },
      };
    }

    case "SET_LINE_QUANTITY": {
      const { productId, variantId, quantity } = action.payload;

      const product = findProduct(productId);

      if (!product) {
        return state;
      }

      const step = findStepByProduct(product);
      const nextQuantity = clampQuantity(quantity, product);

      if (nextQuantity <= 0) {
        return {
          ...state,
          lines: removeCartLine(state.lines, productId, variantId),
        };
      }

      const nextLine: BundleLine = {
        productId,
        variantId,
        quantity: nextQuantity,
      };

      if (step?.selectionMode === "single") {
        return {
          ...state,
          lines: [
            ...removeLinesByStep(state.lines, product.stepId),
            nextLine,
          ],
        };
      }

      return {
        ...state,
        lines: upsertCartLine(state.lines, nextLine),
      };
    }

    case "REMOVE_LINE": {
      const { productId, variantId } = action.payload;

      return {
        ...state,
        lines: removeCartLine(state.lines, productId, variantId),
      };
    }

    case "RESET_BUNDLE": {
      return initialBundleState;
    }

    case "HYDRATE_BUNDLE": {
      return action.payload.state;
    }

    default: {
      return state;
    }
  }
}