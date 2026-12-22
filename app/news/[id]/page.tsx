import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Clock, Eye, ThumbsDown, ThumbsUp, User } from "lucide-react";
import { getNewsById } from "@/lib/api";

interface NewsDetailPageProps {
  params: Promise<{ id: string }>;
}

async function NewsDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getNewsById(id);

  if (!result.data) {
    notFound();
  }

  const post = result.data;

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to News
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <Clock className="h-3.5 w-3.5 text-blue-500" />
          Cached ({`news-${post.id}`}): {new Date(result.generatedAt).toLocaleTimeString()}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/news?category=${encodeURIComponent(tag)}`}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium capitalize text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
          >
            {tag}
          </Link>
        ))}
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        {post.title}
      </h1>

      <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
        {post.body}
      </p>

      <div className="flex flex-wrap items-center gap-5 border-t border-slate-200 pt-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <User className="h-4 w-4" />
          Author #{post.userId}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ThumbsUp className="h-4 w-4 text-emerald-500" />
          {post.reactions.likes} likes
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ThumbsDown className="h-4 w-4 text-rose-500" />
          {post.reactions.dislikes} dislikes
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Eye className="h-4 w-4" />
          {post.views} views
        </span>
      </div>
    </article>
  );
}

export default function NewsDetailPage({ params }: NewsDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl animate-pulse space-y-4 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-24 w-full rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      }
    >
      <NewsDetailContent params={params} />
    </Suspense>
  );
}