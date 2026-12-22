import { cacheLife } from "next/cache";
import { Layers, ShieldCheck, Zap } from "lucide-react";

export default async function AboutPage() {
  "use cache";
  cacheLife("max");

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-3">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          Static / Page-Level Cached
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          About NewsHub
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          NewsHub is a modern news platform built with Next.js App Router, TypeScript,
          Tailwind CSS v4, and Cache Components to showcase fine-grained caching and
          revalidation strategies using DummyJSON Posts API.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Layers className="mb-3 h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h2 className="mb-1 font-semibold text-slate-900 dark:text-white">
            Multi-Level Caching
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Function-level, component-level, and page-level caching with custom profiles.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Zap className="mb-3 h-6 w-6 text-amber-500" />
          <h2 className="mb-1 font-semibold text-slate-900 dark:text-white">
            Streaming & Suspense
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Instant static shells with smooth loading skeletons for async content.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <ShieldCheck className="mb-3 h-6 w-6 text-emerald-500" />
          <h2 className="mb-1 font-semibold text-slate-900 dark:text-white">
            On-Demand Invalidation
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Granular tag and path invalidation via Server Actions in Cache Dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}