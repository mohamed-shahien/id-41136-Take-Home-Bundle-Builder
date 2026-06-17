import {
  Camera as CameraIcon,
  Shield as ShieldIcon,
  Rss as RssIcon,
  LayoutGrid as GridIcon,
  ChevronDown,
} from "lucide-react";
import type { BundleStep } from "@/features/bundle/bundle.types";

const STEP_ICONS: Record<string, typeof CameraIcon> = {
  cameras: CameraIcon,
  plans: ShieldIcon,
  sensors: RssIcon,
  protection: ShieldIcon,
};

interface StepHeaderProps {
  step: BundleStep;
  isOpen: boolean;
  selectedCount: number;
  onToggle: () => void;
}

export function StepHeader({ step, isOpen, selectedCount, onToggle }: StepHeaderProps) {
  const Icon = STEP_ICONS[step.id] ?? GridIcon;
  const hasSelected = selectedCount > 0;

  return (
    <div className="w-full">
      <div className="text-xs font-normal uppercase text-muted mb-1">
        Step {step.order} of 4
      </div>

      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-4 border-t border-b border-line-soft text-left outline-none transition hover:opacity-80"
      >
        <span className="flex items-center gap-3">
          <Icon className="size-5 text-muted" strokeWidth={1.5} />
          <span className="text-lg font-bold text-heading">
            {step.title}
          </span>
        </span>

        <span className="flex items-center gap-2">
          <div className="relative flex items-center h-5">
            {hasSelected && (
              <span key={selectedCount} className="animate-fade-scale text-sm font-bold text-primary inline-block tabular-nums">
                {selectedCount} selected
              </span>
            )}
          </div>
          <ChevronDown
            className={`size-4 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
            strokeWidth={2.5}
          />
        </span>
      </button>
    </div>
  );
}