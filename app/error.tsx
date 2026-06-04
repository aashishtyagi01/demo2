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
    <div className="col-span-1 md:col-span-2 lg:col-span-4 bg-red-950/20 border border-red-900/50 rounded-3xl p-8 flex flex-col items-center justify-center min-h-[220px]">
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
        <AlertCircle className="w-8 h-8 text-red-500" />
      </div>
      <h3 className="text-xl font-bold text-red-500 mb-2 tracking-tight">Failed to load courses</h3>
      <p className="text-red-400/80 mb-6 text-sm max-w-md text-center">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-5 py-2.5 bg-red-900/40 hover:bg-red-900/60 text-red-200 font-medium rounded-xl transition-colors border border-red-800/50"
      >
        Try again
      </button>
    </div>
  );
}
