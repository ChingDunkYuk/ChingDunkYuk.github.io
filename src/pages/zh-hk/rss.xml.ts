import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../../config/site';
import { getDict, localizePath } from '../../i18n/config';
import { getPostSlug, getWritingByLocale } from '../../utils/writing';

export async function GET(context: APIContext) {
  const locale = 'zh-hk';
  const t = getDict(locale);
  const posts = await getWritingByLocale(locale);

  return rss({
    title: `${site.name} — ${t.sections.writing}`,
    description: t.writing.indexDescription,
    site: context.site ?? site.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: new Date(`${post.data.date}-01T00:00:00Z`),
      description: post.data.excerpt,
      link: localizePath(`/writing/${getPostSlug(post)}/`, locale),
    })),
    customData: '<language>zh-hk</language>',
  });
}
