"use client";

import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="col-span-1 md:col-span-2 lg:col-span-4 flex min-h-[220px] flex-col items-center justify-center rounded-3xl border border-red-900/50 bg-red-950/20 p-8">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
        <AlertCircle className="h-8 w-8 text-red-500" />
      </div>
      <h3 className="mb-2 text-xl font-bold tracking-tight text-red-500">
        Failed to load courses
      </h3>
      <p className="mb-6 max-w-md text-center text-sm text-red-400/80">{error.message}</p>
      <button
        onClick={reset}
        className="rounded-xl border border-red-800/50 bg-red-900/40 px-5 py-2.5 font-medium text-red-200 transition-colors hover:bg-red-900/60"
      >
        Try again
      </button>
    </div>
  );
}
