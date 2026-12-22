import { Suspense } from "react";
import { Clock, Radio } from "lucide-react";
import { getLiveFeed } from "@/lib/api";
import NewsCard from "@/components/NewsCard";
import NewsSkeleton from "@/components/NewsSkeleton";

async function LiveFeedContent() {
  const result = await getLiveFeed();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="h-5 w-5 text-rose-500" />
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Live Feed
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Dynamic / uncached stream — bypasses Cache Components on every request.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
          <Clock className="h-3.5 w-3.5" />
          Live: {new Date(result.generatedAt).toLocaleTimeString()}
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.data.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default function LivePage() {
  return (
    <Suspense fallback={<NewsSkeleton count={6} />}>
      <LiveFeedContent />
    </Suspense>
  );
}