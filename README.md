# XP IT Help

A website template for an IT service and tech support business, styled as a Windows XP desktop. Built with [Astro](https://astro.build), no UI framework, one small JavaScript file and one CSS file.

The content in the repository is sample content (the name "IT Help", the email `info@example.com`, prices, references, articles). Replace it with your own.

Visitors get a desktop with icons, draggable windows, a Start menu and a taskbar with a clock. Below that sits the normal content of a business website: services, pricing, references, a blog, FAQ and contact.

> This project is a fan-made stylisation. It is not affiliated with Microsoft and uses none of its files, fonts or sounds. The icons are emoji, the look is pure CSS and the startup sound is generated with WebAudio.

## What is in it

- **XP-style desktop:** windows you can drag, minimise, maximise (also by double-clicking the title bar) and close, window buttons on the taskbar, a Start menu, a clock and a "turn off computer" screen.
- **"What happened?" wizard:** a click-through wizard (device, symptoms, result) with a defrag-style animation. At the end it offers related articles and a pre-filled email.
- **Security Center:** five questions, coloured statuses and an overall rating with advice.
- **Task Manager:** a parody with live-changing values. Opens from the Start menu or by right-clicking the taskbar.
- **Command Prompt:** commands open the site's windows, plus a few jokes (`help`, `dir`, `ping`, `format c:` and more), with history on the arrow keys.
- **Blog:** articles in Markdown, each one opens in its own window. Links from articles to `/contact/`, `/services/` and similar open the matching windows.
- **Mobile:** windows centre on narrow screens, the Start menu fits and scrolls inside, and inputs use 16 px to prevent zoom on iOS.
- **Accessibility and motion:** animations respect `prefers-reduced-motion`. The content (services, pricing) is in the HTML, so search engines can see it.
- **404 page** styled as a blue screen.

## Quick start

```bash
npm install
npm run dev
```

The site runs at `http://localhost:4321`. Create a production build with `npm run build` (output in `dist/`) and check it locally with `npm run preview`. You need a current LTS version of Node.js.

## Structure

```
src/
  components/Window.astro   a window (title bar, buttons, content in the slot)
  content/blog/*.md         articles
  data/
    site.ts                 name, descriptions, email, city, country
    services.ts             services and FAQ
    pricing.ts              price list
    references.ts           references
    home.ts                 welcome window: typical problems, reasons, process
    wizard.ts               devices and symptoms for the wizard
    security.ts             questions for the Security Center
    processes.ts            processes in the Task Manager
  lib/posts.ts              loads the articles
  pages/
    index.astro             the desktop and all the windows
    404.astro               blue screen
    blog/[slug].astro       standalone article page
    sitemap.xml.ts          generated sitemap
    robots.txt.ts           generated robots.txt
    llms.txt.ts             generated llms.txt
  scripts/desktop.js        desktop behaviour, wizard, command prompt, sound
  styles/xp.css             all the styling
public/                     favicon.svg, og.png
```

## Editing the content

The texts live mostly in `src/data`. Editing the fields changes the content of the windows, there is no need to touch the HTML.

- **Basics:** `site.ts` (name, search engine descriptions, contact email, city, country). The email is used for the `mailto:` link and for the form in the Contact window.
- **Welcome window:** the heading and paragraphs are directly in the `welcome` window in `src/pages/index.astro`. The "Sound familiar?" list is in `home.ts`.
- **Services and FAQ:** `services.ts`. A service icon is a key whose emoji is in the `emoji` object in `index.astro`.
- **Pricing:** `pricing.ts` (an overview, groups with `[name, price]` rows and important notes). The prices and the currency are sample values.
- **References:** `references.ts`, each with a `client`, `tool` or `demo` group, tags and a description.
- **Blog:** add a `.md` file to `src/content/blog`:

  ```md
  ---
  title: 'Article title'
  description: 'Short description'
  date: 2026-01-01
  tags:
    - Advice
  draft: false
  ---
  ```

  Link to windows as `[Contact](/contact/)` or `[article](/blog/article-slug/)`.
- **Wizard:** in `wizard.ts` add a device (`id`, `icon`, `title`, optional `post`) and its symptoms (`text`, `causes`, `tip`, optional `post` with an article slug).
- **Security Center:** `security.ts`.
- **Task Manager:** `processes.ts` (`name`, `cpu`, `mem`, `desc`, `msg`).
- **Console commands:** the `cmdWindows` and `cmdCommands` objects in `src/scripts/desktop.js`.

### A new window

In `src/pages/index.astro` add:

```astro
<Window id="my-window" title="Title" icon="📄" w={480} h={360} x={200} y={60}>
  Window content
</Window>
```

and a row in the `apps` array so it gets a desktop icon and a Start menu entry:

```js
['my-window', '📄', 'Title'],
```

Any button or link with the attribute `data-open="my-window"` opens the window.

### Other languages

All the text lives in `src/data`, `src/content/blog`, `src/pages` and `src/scripts/desktop.js`. When translating, also change `lang` in the `<html>` tags, `og:locale` in `src/components/Seo.astro`, `inLanguage` in the JSON-LD and the locale passed to `toLocaleDateString` / `toLocaleTimeString`. The sharing image `public/og.png` contains text as well.

## SEO

- The `<head>` of every page has the title, description, canonical, robots, Open Graph, Twitter Card and JSON-LD structured data (`ProfessionalService`, `WebSite` and `FAQPage` on the home page, `BlogPosting` and `BreadcrumbList` for articles). This is handled by the `src/components/Seo.astro` component.
- Besides its window on the desktop, every article has its own page at `/blog/slug/` that search engines can index.
- `sitemap.xml`, `robots.txt` and `llms.txt` are generated at build time (the `src/pages/*.ts` files). The list of articles is filled in automatically.
- In `src/data/site.ts` set `SITE_URL` to your live domain, otherwise canonical links and the sitemap will point to the sample address.
- The sharing image is `public/og.png` (1200×630), replace it with your own.

## Deployment

The output is a static site and can be deployed to any static hosting (Vercel, Netlify, Cloudflare Pages, your own server). It works without changes on your own domain without a subpath. To deploy into a subpath (for example GitHub Pages at `user.github.io/repo`) you need to set `base` in `astro.config.mjs` and adjust the absolute links (`/favicon.svg`, `/` on the 404 page).

Set `404.html` as the error page on your hosting.

## Contact form

The form has no backend. After submitting, it opens the email client with a pre-filled message to the address from `site.ts`. If you want to send directly from the site, connect it to your own service.

## Using it as a GitHub template

In your repository open Settings, and in the General section tick "Template repository". Then the "Use this template" button will let you create a new repository. Replace the sample content with your own before publishing (see above).

## Author

Created by Lukáš from [OpravWeb](https://opravweb.cz), email [info@opravweb.cz](mailto:info@opravweb.cz).

## License

The template is free to download and to modify and reuse in any way, including commercially, with no obligation to credit. MIT License, see the [LICENSE](LICENSE) file.
