import type { BundleState } from "@/features/bundle/bundle.types";

export interface BundleStorageRepository {
  get(): BundleState | null;
  save(state: BundleState): void;
  clear(): void;
}