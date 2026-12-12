# Adhin — personal portfolio

A one-page portfolio and four case studies, built as an editorial, slightly tactile website: warm paper, oversized type, a single orange accent, and motion that stays out of the way. Everything is written in code — no image assets, no CMS.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5**, **Tailwind CSS 4** and **GSAP 3**.

---

## Run it

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:3000`).

```bash
npm run build   # production build + type check
npm run start   # serve the production build
npm run lint    # eslint
```

---

## Where to edit

Almost all copy, links, projects and colours live in **one file**:

```
src/content/site.ts
```

| Export | What it controls |
| --- | --- |
| `site` | Name, role, location, time zone, email, availability, social links, canonical URL |
| `nav` | Header / footer navigation labels and anchors |
| `hero` | Hero kicker, headline lines, intro, CTAs, badge, marquee words |
| `stats` | Numbers in the About section |
| `services` | Service cards (title, body, tags) |
| `principles` | Scrolling ticker between About and Services |
| `about` | About headlines, bio paragraphs, closing note, portrait caption |
| `experience` | Timeline rows |
| `clients` | Collaborator grid in the Services section |
| `projects` | Every case study — see below |

### Personal details to replace

Before publishing, update:

- `site.name`, `site.role`, `site.email`, `site.location`
- `site.url` (used for canonical URLs, Open Graph and `sitemap.xml`)
- `site.socials[].href`
- `site.availability` / `site.availabilityNote`
- `hero.intro`, `about.bio`, `experience`
- The placeholder project details and quotes

The `// ← edit me` markers in `site.ts` point to the most important ones.

### Colours and type

Design tokens live at the top of `src/app/globals.css`:

```css
--color-paper: #f1eee7; /* background */
--color-ink: #232323;   /* near-black text */
--color-accent: #ff9100;/* orange */
--color-ember: #b85300; /* darker orange for small text on paper */
--color-void: #141412;  /* dark sections */
```

Fonts are wired up in `src/app/layout.tsx`:

- **Geist** — display + body
- **Instrument Serif** — the italic accent lines
- **Geist Mono** — labels and metadata

---

## Adding or editing a case study

Each entry in `projects` becomes a page at `/work/<slug>` automatically (static params, metadata, previous/next links, sitemap).

```ts
{
  slug: "halcyon",
  name: "Halcyon",
  tagline: "A calmer way to invest",
  year: "2026",
  sector: "Fintech",
  role: "Design & development",
  timeline: "10 weeks",
  stack: ["Next.js", "TypeScript", "Tailwind"],
  summary: "One or two sentences used on cards and in metadata.",
  art: "browser", // browser | dashboard | editorial | type
  colors: { bg: "#EFEAE1", ink: "#232323", accent: "#FF9100", soft: "#DED6C7" },
  challenge: "The brief, in the client's words.",
  approach: [
    { title: "Editorial first", body: "What you did and why." },
    { title: "Motion with manners", body: "What you did and why." },
    { title: "Numbers that behave", body: "What you did and why." },
  ],
  outcomes: [
    { value: "2.4×", label: "Demo requests after launch" },
    { value: "38%", label: "Longer average session" },
    { value: "98", label: "Lighthouse performance" },
  ],
  quote: { text: "…", author: "Maya Chen", role: "Co-founder, Halcyon" },
  url: "#", // optional live link
  featured: true,
}
```

The `art` field picks one of four hand-drawn CSS compositions in `src/components/project-art.tsx`. Each one uses the project's `colors` and is responsive via container queries. Replace the compositions there if you want different artwork; there are no image files to manage.

> The home page shows all projects in `projects` and case-study pages link to the next one in the array, so order matters.

---

## Project structure

```
src/
  app/
    layout.tsx              fonts, metadata, header/footer, reveal provider
    page.tsx                home page composition + JSON-LD
    globals.css             design tokens, textures, components
    work/[slug]/page.tsx    case-study template
    not-found.tsx           404
    sitemap.ts / robots.ts  SEO routes
    icon.svg                favicon
  components/               header, hero, work list, about, services,
                            contact form, footer, project artwork, marquee…
  content/site.ts           ← all editable content
  lib/utils.ts              `cn` helper
public/                     empty — there are no image assets by design
```

## Interactions

- **Hero** — CSS-driven intro (so the first paint never flashes), pointer parallax on fine-pointer devices.
- **Work list** — cursor-following artwork preview on desktop; full-width artwork on phones.
- **Scroll reveals** — one shared IntersectionObserver in `layout.tsx` (`[data-reveal]`); add the attribute to any element you want to fade up.
- **Marquees / badge** — pure CSS animations, all disabled under `prefers-reduced-motion`.
- **Mobile menu** — focus moves to the close button, `Escape` closes it, and body scroll is locked while open.
- **Contact form** — composes a `mailto:` with the selected budget and message; nothing is posted to a server.

## Notes for the next person

- **Next.js 16 cache components are on** (`cacheComponents: true` in `next.config.ts`). Only static values are used for dates so the build stays fully static.
- The case-study route opts out of instant-navigation shell validation with `export const instant = false` because the whole page depends on its slug. If you add a shared page shell later, move the `params` read into a `<Suspense>` boundary and remove that export.
- The custom `lg` breakpoint is overridden to `60rem` in `globals.css` to keep the header/work-preview switch consistent.
- All motion is CSS or GSAP with a reduced-motion escape hatch; respect it when adding new effects.

## Deploy

The site is fully static and deploys anywhere that runs Next.js. On Vercel:

1. Push the repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Set the production domain, then update `site.url` to match so canonical URLs and the sitemap are correct.

```bash
npm run build
```

should pass before deploying — it type-checks and prerenders every page.
