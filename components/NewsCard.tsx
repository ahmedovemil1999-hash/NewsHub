import Link from "next/link";
import { Eye, ThumbsUp } from "lucide-react";
import type { Post } from "@/lib/types";

interface NewsCardProps {
  post: Post;
}

export default function NewsCard({ post }: NewsCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div className="mb-3 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium capitalize text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
        <Link href={`/news/${post.id}`}>{post.title}</Link>
      </h3>

      <p className="mb-4 line-clamp-3 flex-1 text-sm text-slate-600 dark:text-slate-400">
        {post.body}
      </p>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <ThumbsUp className="h-3.5 w-3.5" />
            {post.reactions.likes}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {post.views}
          </span>
        </div>

        <Link
          href={`/news/${post.id}`}
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}