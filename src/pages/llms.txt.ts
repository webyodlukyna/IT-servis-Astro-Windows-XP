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
    `Kontakt: ${CONTACT_EMAIL}. Osobně: ${CITY} a okolí, na dálku kdekoliv. Orientační ceník je uveden na hlavní stránce.`,
    '',
    '## Služby',
    '',
    ...SERVICES.map((s) => `- ${s.title}: ${s.summary}`),
    '',
    '## Hlavní stránka',
    '',
    `- [${SITE_NAME}](${abs('/')}): Interaktivní plocha ve stylu Windows XP se službami, ceníkem, referencemi, dotazy a kontaktem.`,
    '',
    '## Články',
    '',
    ...posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}/`)}): ${p.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
