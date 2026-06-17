import type { BundleStorageRepository } from "./bundle-storage.repository";

export function createIndexedDbBundleRepository(): BundleStorageRepository {
  return {
    get() {
      throw new Error("IndexedDB repository is not implemented yet.");
    },

    save() {
      throw new Error("IndexedDB repository is not implemented yet.");
    },

    clear() {
      throw new Error("IndexedDB repository is not implemented yet.");
    },
  };
}