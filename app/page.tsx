import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Radio, RefreshCw } from "lucide-react";
import FeaturedNews from "@/components/FeaturedNews";
import NewsSkeleton from "@/components/NewsSkeleton";

export default function HomePage() {
  return (
    <div className="space-y-12">
      
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xs sm:px-12 dark:border-slate-800 dark:bg-slate-900">
        <span className="mb-4 inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
          Powered by Next.js Cache Components
        </span>

        <h1 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Stay Informed with <span className="text-blue-600 dark:text-blue-400">NewsHub</span>
        </h1>

        <p className="mx-auto mb-8 max-w-xl text-base text-slate-600 dark:text-slate-400">
          A modern news platform demonstrating function-level, component-level, and
          page-level caching alongside dynamic live feeds and real-time invalidation.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Browse All News
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/live"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Radio className="h-4 w-4 text-rose-500" />
            Live Feed
          </Link>

          <Link
            href="/cache-dashboard"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4 text-emerald-500" />
            Cache Dashboard
          </Link>
        </div>
      </section>

      {/* Component-level Cached Featured News */}
      <Suspense fallback={<NewsSkeleton count={4} />}>
        <FeaturedNews />
      </Suspense>
    </div>
  );
}
