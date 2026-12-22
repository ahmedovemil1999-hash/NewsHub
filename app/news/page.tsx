import { Suspense } from "react";
import { Clock } from "lucide-react";
import { getAllNews, getCategories } from "@/lib/api";
import NewsCatalogClient from "@/components/NewsCatalogClient";
import NewsSkeleton from "@/components/NewsSkeleton";

interface NewsPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function NewsCatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, newsResult, categoriesResult] = await Promise.all([
    searchParams,
    getAllNews(30),
    getCategories(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            News Catalog
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Cached using <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800">news-all</code> tag and <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800">newsCatalog</code> profile.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 text-blue-500" />
          Cached: {new Date(newsResult.generatedAt).toLocaleTimeString()}
        </span>
      </div>

      <NewsCatalogClient
        posts={newsResult.data}
        categories={categoriesResult.data}
        initialCategory={category || "all"}
      />
    </div>
  );
}

export default function NewsPage({ searchParams }: NewsPageProps) {
  return (
    <Suspense fallback={<NewsSkeleton count={6} />}>
      <NewsCatalogContent searchParams={searchParams} />
    </Suspense>
  );
}