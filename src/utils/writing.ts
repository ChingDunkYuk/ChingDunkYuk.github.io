import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../types';

export type WritingEntry = CollectionEntry<'writing'>;

/** Extract the locale-free URL slug from the collection entry ID (e.g. "en/tianxia-limin" -> "tianxia-limin"). */
export function getPostSlug(post: WritingEntry): string {
  return post.id.replace(/^[^/]+\//, '');
}

/**
 * Return all published writing entries for a given locale,
 * sorted newest-first (then by `order` ascending within the same month).
 */
export async function getWritingByLocale(locale: Locale): Promise<WritingEntry[]> {
  const entries = await getCollection('writing', ({ data }) => data.locale === locale);
  return entries.sort(
    (a, b) => b.data.date.localeCompare(a.data.date) || a.data.order - b.data.order
  );
}
