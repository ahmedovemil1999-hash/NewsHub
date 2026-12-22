import { cacheLife, cacheTag } from "next/cache";
import { Clock, Sparkles } from "lucide-react";
import { getFeaturedNews } from "@/lib/api";
import NewsCard from "./NewsCard";

export default async function FeaturedNews() {
  "use cache";
  cacheLife("featuredNews");
  cacheTag("featured-news");

  const result = await getFeaturedNews();

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Featured News
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 text-blue-500" />
          Cached: {new Date(result.generatedAt).toLocaleTimeString()}
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {result.data.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}