import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, CONTACT_EMAIL, CITY } from '../data/site';
import { SERVICES } from '../data/services';
import { posts } from '../lib/posts';

const abs = (path: string) => new URL(path, SITE_URL).href;

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `Contact: ${CONTACT_EMAIL}. On site: ${CITY} and surroundings, remotely anywhere. An indicative price list is on the home page.`,
    '',
    '## Services',
    '',
    ...SERVICES.map((s) => `- ${s.title}: ${s.summary}`),
    '',
    '## Home page',
    '',
    `- [${SITE_NAME}](${abs('/')}): An interactive Windows XP-style desktop with services, pricing, references, FAQ and contact.`,
    '',
    '## Articles',
    '',
    ...posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}/`)}): ${p.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
