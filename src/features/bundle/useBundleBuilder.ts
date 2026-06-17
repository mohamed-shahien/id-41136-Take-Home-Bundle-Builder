import { useEffect, useMemo, useReducer } from "react";

import bundleData from "@/data/bundle-data.json";
import { createLocalStorageBundleRepository } from "@/repositories/local-storage-bundle.repository";

import { bundleReducer, initialBundleState } from "./bundle.reducer";
import {
  getBundleTotals,
  getProductsByStepId,
  getResolvedBundleLines,
  hasSelectedLines,
} from "./bundle.selectors";
import type {
  BundleData,
  ProductId,
  StepId,
  VariantId,
} from "./bundle.types";

const data = bundleData as BundleData;
export function useBundleBuilder() {
  const [state, dispatch] = useReducer(bundleReducer, initialBundleState);

  const storageRepository = useMemo(() => {
    return createLocalStorageBundleRepository(data.bundle.storageKey);
  }, []);
  useEffect(() => {
    const savedState = storageRepository.get();

    if (!savedState) {
      return;
    }
    dispatch({
      type: "HYDRATE_BUNDLE",
      payload: {
        state: savedState,
      },
    });
  }, [storageRepository]);

  const activeStep = useMemo(() => {
    return data.steps.find((step) => step.id === state.activeStepId);
  }, [state.activeStepId]);

const activeStepProducts = useMemo(() => {
  if (!state.activeStepId) {
    return [];
  }

  return getProductsByStepId(data, state.activeStepId);
}, [state.activeStepId]);

  const resolvedLines = useMemo(() => {
    return getResolvedBundleLines(data, state.lines);
  }, [state.lines]);

  const totals = useMemo(() => {
    return getBundleTotals(resolvedLines);
  }, [resolvedLines]);

  function setActiveStep(stepId: StepId | null) {
    dispatch({
      type: "SET_ACTIVE_STEP",
      payload: {
        stepId,
      },
    });
  }

  function setActiveVariant(productId: ProductId, variantId: VariantId) {
    dispatch({
      type: "SET_ACTIVE_VARIANT",
      payload: {
        productId,
        variantId,
      },
    });
  }

  function setLineQuantity(
    productId: ProductId,
    variantId: VariantId,
    quantity: number,
  ) {
    dispatch({
      type: "SET_LINE_QUANTITY",
      payload: {
        productId,
        variantId,
        quantity,
      },
    });
  }

  function removeLine(productId: ProductId, variantId: VariantId) {
    dispatch({
      type: "REMOVE_LINE",
      payload: {
        productId,
        variantId,
      },
    });
  }

  function saveSystemForLater() {
    storageRepository.save(state);
  }

  function clearSavedSystem() {
    storageRepository.clear();
  }

  function resetBundle() {
    dispatch({
      type: "RESET_BUNDLE",
    });

    storageRepository.clear();
  }

  return {
    data,
    state,
    activeStep,
    activeStepProducts,
    resolvedLines,
    totals,
    hasSelectedLines: hasSelectedLines(state),
    setActiveStep,
    setActiveVariant,
    setLineQuantity,
    removeLine,
    saveSystemForLater,
    clearSavedSystem,
    resetBundle,
  };
}