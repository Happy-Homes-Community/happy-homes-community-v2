# Roadmap: what's done, what's next

_Last updated: 12 October 2026_

The site's UI is built. The main remaining job is **connecting every page to the Outstatic CMS** so the charity can update content without a developer. See [`CMS.md`](CMS.md) for the how-to recipe.

---

## ✅ Done so far

### Foundations
- [x] Next.js 16 + TypeScript project set up
- [x] Tailwind v4 + daisyUI with the Happy Homes brand theme (orange / green / teal / cream)
- [x] Site metadata, OpenGraph tags, favicon
- [x] Outstatic installed and wired up (`/outstatic` admin UI, `/api/outstatic` routes, separate CMS layout)
- [x] `getPageData()` helper + typed content interfaces (`app/lib/contentParser.ts`, `app/types/content.ts`)

### UI / pages
- [x] Navbar (responsive, mobile burger menu)
- [x] Footer (links, contact, socials, charity number)
- [x] Home page: hero carousel, mission, "What we offer", upcoming events, partner logos
- [x] About page: goal, constitution, our work, our people
- [x] Contact page
- [x] Blog listing + blog article page (supports PDF-only posts like annual reports)
- [x] Custom 404 page

### CMS content created so far
- [x] `pages` collection with a `welcomeMessage` custom field, and a `landing` document (published)
- [x] `our-mission` singleton (content entered, **status: draft**, no custom fields yet)
- [x] Proof of concept: the home page fetches `pages/landing` from the CMS, though it doesn't render it yet

---

## 🚧 To do: CMS integration

Each item is a self-contained piece of work that suits one PR. Suggested models are a starting point; adjust if you have a better idea.

### Home page (`app/page.tsx`, `app/data.ts`, `HeroCarousel.tsx`)
- [ ] **Hero text**: render `welcomeMessage` / tagline from `pages/landing` instead of the hard-coded text in `HeroCarousel.tsx`
- [ ] **Hero images**: the carousel now reads every image in `public/carousel/` automatically (see its README), so no code edit is needed. Still to do: make them editable in the CMS (image list field on `landing`, or a `hero-slides` collection)
- [ ] **Mission**: render the `our-mission` singleton (`getSingletonBySlug`) instead of `missionData`; publish it in the CMS. The Markdown body already contains the intro + bullet points
- [ ] **What we offer**: `offers` collection (title, description, image)
- [ ] **Upcoming events**: use the `events` collection (see Events below), showing the next 3 by date
- [ ] **Partners**: `partners` collection (name, logo, website URL)
- [ ] Remove `app/data.ts` once everything above is migrated

### About page (`app/about/page.tsx`)
- [ ] `about` singleton for goal / constitution / our-work copy
- [ ] `team` collection (name, role, leadership vs volunteer, photo/emoji)
- [ ] Remove or use the unused `AboutPageData` type in `app/types/content.ts`

### Blog (`app/blog/*`)
- [ ] `blog` collection with fields: `description`, `coverImage`, `isPdf` (or a `pdfUrl` field that's empty for normal posts)
- [ ] Listing page: `load()` → published posts sorted by `publishedAt` desc
- [ ] Article page: `getDocumentBySlug("blog", slug)` + `generateStaticParams` from `getDocumentSlugs("blog")`, rendering the body with `react-markdown`
- [ ] Migrate the 3 existing posts (incl. the two PDFs in `public/blog/documents/`)
- [ ] Delete `app/blog/blogData.ts` and possibly `app/types/blog.ts`

### Events (`app/events/page.tsx`)
- [x] `events` collection (title, date, description, poster image, location, optional link)
- [x] Build the Events page (upcoming vs past)
- [x] Event detail page (`/events/[slug]`) so the home page "Read More" links (currently `#`) go somewhere
- [x] Add "Events" to the navbar and footer links

### Contact page / global
- [ ] `site-settings` singleton: contact name/email, social links, charity number, footer description
- [ ] Use it in `Footer.tsx`, `contact/page.tsx`, and possibly `Navbar.tsx`

---

## 🧹 Known issues / tech debt

- [x] ~~`npm run lint` fails~~: fixed the unescaped apostrophes in `app/not-found.tsx`. Lint now passes with warnings only (unused vars, `<img>` usage)
- [x] `app/page.tsx` unused imports and `page` variable removed (the `pages/landing` fetch returns when the hero text is wired up)
- [x] `app/page.tsx` requests `heroImage` and `cta` fields that don't exist in the `pages` schema
- [x] `react-markdown` is imported but only installed transitively via Outstatic. Add it to `package.json`
- [x] `gray-matter` is in `package.json` but unused (Outstatic handles parsing). Remove it, or use it deliberately
- [x] The blog article page uses `prose` classes, but `@tailwindcss/typography` isn't installed
- [x] Content in `pages/landing` contains test text (`"…test change"`)
- [x] `HeroCarousel` useEffect dependency warning; carousel buttons need `aria-label`s
- [ ] Replace `<img>` with `next/image` (ESLint warnings across components)
- [x] `getDocumentBySlug` doesn't filter drafts, so add a `status === "published"` check in `getPageData` (or a separate helper)
- [ ] `.idea/` (JetBrains config) is committed. Consider git-ignoring it
- [ ] Confirm the production hosting and deployment setup and document it in [`ARCHITECTURE.md`](ARCHITECTURE.md#deployment)

## 🔐 Backlog: content governance and publishing

- [ ] **Four-eyes approval for content**: a second person approves CMS changes before they go live (e.g. required PR review before merge to `main`). Needed once more admins start editing; the CMS currently commits straight to `main`
- [ ] **Protect `main`**: require a pull request and the CI `build` check; no direct pushes, even for people with write access. Only possible once the CMS no longer commits to `main` directly (see next item)
- [ ] **Auto-publish via a `content` branch**: CMS saves to `content` (`OST_REPO_BRANCH=content`); a GitHub Action opens a PR to `main` and enables auto-merge once CI is green; a second Action merges `main` back into `content`. Design notes in [`CMS.md`](CMS.md#optional-branch-based-content-workflow)
- [ ] Decide the production OAuth app and who gets write access; write a one-page guide for non-technical admins

## 💡 Nice to have (later)

- [x] CI (GitHub Actions) running lint, tests, build and a smoke test on PRs and pushes to `main` ([`TESTING.md`](TESTING.md))
- [x] Basic tests (event date logic, CMS content checks, route smoke test)
- [ ] Browser tests (e.g. Playwright) for the interactive parts: events tabs, carousel, mobile menu
- [ ] **Privacy policy**: draft page exists at `/privacy` and is linked from the footer, but still shows a DRAFT banner and is `noindex`. Trustees to confirm the `[CONFIRM]` items, then remove the banner and the `robots` noindex in `app/privacy/page.tsx`
- [ ] Contact form (currently `mailto:` links only)
- [ ] Per-page SEO metadata (`generateMetadata`) driven from the CMS
- [ ] Accessibility audit (contrast of orange text on cream, keyboard navigation of the carousel)
