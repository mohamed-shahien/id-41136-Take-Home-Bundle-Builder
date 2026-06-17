import type { BundleState } from "@/features/bundle/bundle.types";

import type { BundleStorageRepository } from "./bundle-storage.repository";

export function createLocalStorageBundleRepository(
  storageKey: string,
): BundleStorageRepository {
  return {
    get() {
      if (typeof window === "undefined") {
        return null;
      }

      try {
        const savedState = window.localStorage.getItem(storageKey);

        if (!savedState) {
          return null;
        }

        return JSON.parse(savedState) as BundleState;
      } catch {
        window.localStorage.removeItem(storageKey);
        return null;
      }
    },

    save(state) {
      if (typeof window === "undefined") {
        return;
      }

      window.localStorage.setItem(storageKey, JSON.stringify(state));
    },

    clear() {
      if (typeof window === "undefined") {
        return;
      }

      window.localStorage.removeItem(storageKey);
    },
  };
}