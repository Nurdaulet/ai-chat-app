import { AlertCircle } from "lucide-react";

export function ErrorBanner({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="mb-4 flex max-w-3xl items-start gap-3 rounded-lg border border-red-200/25 bg-red-500/12 px-4 py-3 text-sm text-red-50 backdrop-blur">
      <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
      <p>{message}</p>
    </div>
  );
}
