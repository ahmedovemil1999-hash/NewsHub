"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Layers, RefreshCw, Sparkles, Trash2 } from "lucide-react";
import {
  invalidateAllNewsAction,
  invalidateSelectedNewsAction,
  refreshDashboardPathAction,
  revalidateFeaturedNewsAction,
} from "@/lib/cache-actions";

export default function CacheDashboardClient() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState("1");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const runAction = (label: string, action: () => Promise<void>) => {
    startTransition(async () => {
      await action();
      router.refresh();
      setStatusMessage(`${label} completed at ${new Date().toLocaleTimeString()}.`);
    });
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          disabled={isPending}
          onClick={() => runAction("Refresh Page", refreshDashboardPathAction)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <RefreshCw className={`h-4 w-4 ${isPending ? "animate-spin" : ""}`} />
          Refresh Page
        </button>

        <button
          disabled={isPending}
          onClick={() =>
            runAction("Invalidate All News (updateTag)", invalidateAllNewsAction)
          }
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
          Invalidate All News
        </button>

        <button
          disabled={isPending}
          onClick={() =>
            runAction(
              "Revalidate Featured News (revalidateTag)",
              revalidateFeaturedNewsAction
            )
          }
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50"
        >
          <Sparkles className="h-4 w-4" />
          Revalidate Featured
        </button>

        <div className="flex gap-2">
          <input
            type="number"
            min={1}
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            placeholder="ID"
            aria-label="News ID to invalidate"
            className="w-20 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            disabled={isPending}
            onClick={() =>
              runAction(
                `Invalidate News #${selectedId}`,
                () => invalidateSelectedNewsAction(selectedId)
              )
            }
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Layers className="h-4 w-4" />
            Invalidate #{selectedId || "?"}
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
          {statusMessage}
        </div>
      )}
    </div>
  );
}