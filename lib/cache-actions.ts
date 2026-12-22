"use server";

import { revalidatePath, revalidateTag, updateTag } from "next/cache";

export async function invalidateAllNewsAction() {
  updateTag("news-all");
  revalidatePath("/news");
  revalidatePath("/categories");
  revalidatePath("/cache-dashboard");
}


export async function invalidateSelectedNewsAction(id: string) {
  const cleanId = id.trim();
  if (!cleanId) return;

  revalidateTag(`news-${cleanId}`, "max");
  revalidatePath(`/news/${cleanId}`);
  revalidatePath("/cache-dashboard");
}


export async function revalidateFeaturedNewsAction() {
  revalidateTag("featured-news", "max");
  revalidatePath("/");
  revalidatePath("/cache-dashboard");
}


export async function refreshDashboardPathAction() {
  revalidatePath("/cache-dashboard");
}