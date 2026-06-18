import { getProductsByStepId } from "@/features/bundle/bundle.selectors";
import type {
  BundleData,
  BundleState,
  ProductId,
  StepId,
  VariantId,
} from "@/features/bundle/bundle.types";

import { StepAccordion } from "./StepAccordion";

interface BundleBuilderProps {
  data: BundleData;
  state: BundleState;
  setActiveStep: (stepId: StepId | null) => void;
  setActiveVariant: (productId: ProductId, variantId: VariantId) => void;
  setLineQuantity: (
    productId: ProductId,
    variantId: VariantId,
    quantity: number,
  ) => void;
}

export function BundleBuilder({
  data,
  state,
  setActiveStep,
  setActiveVariant,
  setLineQuantity,
}: BundleBuilderProps) {
  function getNextStepId(currentStepId: StepId): StepId | null {
    const currentIndex = data.steps.findIndex((step) => step.id === currentStepId);
    const nextStep = data.steps[currentIndex + 1];

    return nextStep?.id ?? null;
  }

  return (
    <div className="space-y-3 ">
      <div className="text-center lg:hidden pb-2">
        <h1 className="text-3xl font-bold text-heading">
          {data.bundle.title}
        </h1>
      </div>

      {data.steps.map((step) => {
        const isOpen = state.activeStepId === step.id;
        const products = getProductsByStepId(data, step.id);

        return (
          <StepAccordion
            key={step.id}
            step={step}
            products={products}
            state={state}
            isOpen={isOpen}
            currency={data.bundle.currency}
            locale={data.bundle.locale}
            onToggle={() => setActiveStep(isOpen ? null : step.id)}
            onNext={() => setActiveStep(getNextStepId(step.id))}
            onVariantChange={setActiveVariant}
            onQuantityChange={setLineQuantity}
          />
        );
      })}
    </div>
  );
}