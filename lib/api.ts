import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import type { CachedData, Post, PostsResponse } from "./types";

const BASE_URL = process.env.NEWS_API_BASE_URL || "https://dummyjson.com/posts";


export async function getAllNews(limit = 30): Promise<CachedData<Post[]>> {
  "use cache";
  cacheLife("newsCatalog");
  cacheTag("news-all");

  const res = await fetch(`${BASE_URL}?limit=${limit}`);
  if (!res.ok) {
    throw new Error(`Xəbərlər yüklənə bilmədi: ${res.status}`);
  }

  const data: PostsResponse = await res.json();
  return {
    data: data.posts,
    generatedAt: new Date().toISOString(),
    cacheSource: 'news-all (profile: "newsCatalog")',
  };
}


export async function getNewsById(id: string): Promise<CachedData<Post | null>> {
  "use cache";
  cacheLife("newsCatalog");
  cacheTag("news-all", `news-${id}`);

  const res = await fetch(`${BASE_URL}/${id}`);
  if (res.status === 404) {
    return {
      data: null,
      generatedAt: new Date().toISOString(),
      cacheSource: `news-${id} (404)`,
    };
  }
  if (!res.ok) {
    throw new Error(`Xəbər (${id}) yüklənə bilmədi`);
  }

  const data: Post = await res.json();
  return {
    data,
    generatedAt: new Date().toISOString(),
    cacheSource: `news-${id}, news-all (profile: "newsCatalog")`,
  };
}


export async function getFeaturedNews(): Promise<CachedData<Post[]>> {
  "use cache";
  cacheLife("featuredNews");
  cacheTag("featured-news");

  const res = await fetch(`${BASE_URL}?limit=4&skip=0`);
  if (!res.ok) {
    throw new Error("Önə çıxan xəbərlər yüklənə bilmədi");
  }

  const data: PostsResponse = await res.json();
  return {
    data: data.posts,
    generatedAt: new Date().toISOString(),
    cacheSource: 'featured-news (profile: "featuredNews")',
  };
}


export async function getCategories(): Promise<CachedData<string[]>> {
  "use cache";
  cacheLife("newsCatalog");
  cacheTag("news-all");

  const res = await fetch(`${BASE_URL}?limit=50`);
  if (!res.ok) {
    throw new Error("Kateqoriyalar yüklənə bilmədi");
  }

  const data: PostsResponse = await res.json();
  const tagSet = new Set<string>();
  data.posts.forEach((post) => {
    post.tags.forEach((tag) => tagSet.add(tag));
  });

  return {
    data: Array.from(tagSet).sort(),
    generatedAt: new Date().toISOString(),
    cacheSource: 'news-all (categories derived)',
  };
}


export async function getLiveFeed(): Promise<CachedData<Post[]>> {
  await connection();

  const randomSkip = Math.floor(Math.random() * 20);
  const res = await fetch(`${BASE_URL}?limit=6&skip=${randomSkip}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Canlı lent yüklənə bilmədi");
  }

  const data: PostsResponse = await res.json();
  return {
    data: data.posts,
    generatedAt: new Date().toISOString(),
    cacheSource: "Dynamic / Uncached (connection)",
  };
}