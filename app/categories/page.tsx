import Link from "next/link";
import { Suspense } from "react";
import { Clock, Tag } from "lucide-react";
import { getCategories } from "@/lib/api";

async function CategoriesContent() {
  const result = await getCategories();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Categories
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Derived from cached posts under <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800">news-all</code>.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 text-blue-500" />
          Cached: {new Date(result.generatedAt).toLocaleTimeString()}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {result.data.map((category) => (
          <Link
            key={category}
            href={`/news?category=${encodeURIComponent(category)}`}
            className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
          >
            <div className="flex items-center gap-2.5">
              <Tag className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="font-medium capitalize text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                {category}
              </span>
            </div>
            <span className="text-xs text-slate-400">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            />
          ))}
        </div>
      }
    >
      <CategoriesContent />
    </Suspense>
  );
}