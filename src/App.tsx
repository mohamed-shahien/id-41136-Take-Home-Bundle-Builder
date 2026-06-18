import { Toaster } from "sonner";
import { BundleExperience } from "./components/BundleExperience";

export default function App() {
  return (
    <>
      <main className="min-h-screen bg-white px-4 py-10 text-slate-950">
        <div className="mx-auto max-w-[var(--desktop-page-width)]">
          <BundleExperience />
        </div>
      </main>
      <Toaster position="top-center" richColors />
    </>
  );
}