import { Suspense } from "react";
import { Clock, Database } from "lucide-react";
import { getAllNews, getCategories, getFeaturedNews, getNewsById } from "@/lib/api";
import CacheDashboardClient from "@/components/CacheDashboardClient";

async function CacheStatusCards() {
  const [allNews, featured, categories, sampleDetail] = await Promise.all([
    getAllNews(30),
    getFeaturedNews(),
    getCategories(),
    getNewsById("1"),
  ]);

  const entries = [
    {
      name: "All News Catalog",
      tag: "news-all",
      profile: "newsCatalog",
      generatedAt: allNews.generatedAt,
      detail: `${allNews.data.length} posts loaded`,
    },
    {
      name: "Featured News",
      tag: "featured-news",
      profile: "featuredNews",
      generatedAt: featured.generatedAt,
      detail: `${featured.data.length} featured posts`,
    },
    {
      name: "Categories List",
      tag: "news-all",
      profile: "newsCatalog",
      generatedAt: categories.generatedAt,
      detail: `${categories.data.length} categories`,
    },
    {
      name: "Selected News (#1)",
      tag: "news-1, news-all",
      profile: "newsCatalog",
      generatedAt: sampleDetail.generatedAt,
      detail: sampleDetail.data ? sampleDetail.data.title : "Not found",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {entries.map((entry) => (
        <div
          key={entry.name}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">
              {entry.name}
            </h2>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              {entry.profile}
            </span>
          </div>

          <p className="mb-3 line-clamp-1 text-sm text-slate-600 dark:text-slate-400">
            {entry.detail}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>Tag: {entry.tag}</span>
            <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 text-emerald-500" />
              {new Date(entry.generatedAt).toLocaleTimeString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CacheDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2.5">
        <Database className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Cache Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Inspect generation timestamps and trigger targeted cache invalidation.
          </p>
        </div>
      </div>

      <CacheDashboardClient />

      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              />
            ))}
          </div>
        }
      >
        <CacheStatusCards />
      </Suspense>
    </div>
  );
}