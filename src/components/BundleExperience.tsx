import { BundleBuilder } from "@/components/builder/BundleBuilder";
import { ReviewPanel } from "@/components/review/ReviewPanel";
import { useBundleBuilder } from "@/features/bundle/useBundleBuilder";

export function BundleExperience() {
        const bundle = useBundleBuilder();

        return (
                <div className="grid gap-7 lg:grid-cols-[var(--desktop-main-width)_var(--desktop-review-width)]">
                        <BundleBuilder
                                data={bundle.data}
                                state={bundle.state}
                                setActiveStep={bundle.setActiveStep}
                                setActiveVariant={bundle.setActiveVariant}
                                setLineQuantity={bundle.setLineQuantity}
                        />

                        <ReviewPanel
                                data={bundle.data}
                                resolvedLines={bundle.resolvedLines}
                                totals={bundle.totals}
                                onQuantityChange={bundle.setLineQuantity}
                                onSave={bundle.saveSystemForLater}
                        />
                </div>
        );
}