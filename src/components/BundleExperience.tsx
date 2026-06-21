import { BundleBuilder } from "@/components/builder/BundleBuilder";
import { ReviewPanel } from "@/components/review/ReviewPanel";
import { useBundleBuilder } from "@/features/bundle/useBundleBuilder";

export function BundleExperience() {
        const bundle = useBundleBuilder();

        return (
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[var(--desktop-main-width)_var(--desktop-review-width)] [&>*]:min-w-0">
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