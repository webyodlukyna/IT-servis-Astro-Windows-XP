import type { APIRoute } from 'astro';
import { SITE_URL } from '../data/site';
import { posts } from '../lib/posts';

const abs = (path: string) => new URL(path, SITE_URL).href;
const day = (date: Date) => date.toISOString().slice(0, 10);

export const GET: APIRoute = () => {
  const items = [
    { loc: abs('/'), lastmod: day(new Date()) },
    ...posts.map((post) => ({ loc: abs(`/blog/${post.slug}/`), lastmod: day(post.date) })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...items.map((i) => `  <url><loc>${i.loc}</loc><lastmod>${i.lastmod}</lastmod></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
