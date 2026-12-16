# Gun8hoot Portfolio — Project Summary

A personal portfolio for Nathan "Gun8hoot" Clavel, a cybersecurity-focused student at
42 Le Havre, styled to look like a terminal and a Markdown document at once.

> Agent working instructions (commands, gotchas, env-var quirks) live in `AGENTS.md`.
> This file is the human-readable project summary.

## Overview

| | |
|---|---|
| **Live site** | `clavel.sh` (served at `gun8hoot.me`) |
| **Repo contents** | Frontend only: React + TypeScript, served by Bun (`Bun.serve`, no separate bundler in dev) |
| **Styling** | Plain CSS, dark Kanagawa-inspired palette, Monaspace Argon fonts |
| **Language** | French (default) and English, toggled and remembered |
| **Backend** | External — not in this repo. The contact form POSTs to `https://gun8hoot.me/api/sendMessage` (an Express API relaying messages to a Matrix room, deployed separately with an API gateway, behind Cloudflare/Turnstile) |

## Frontend

### Visual theme
- Section titles render as `## heading`, lists as `- item`, links as a highlighted
  terminal line — the look is "terminal meets Markdown document."
- Palette: dark background (`#1C1C1C`), Kanagawa-style reds/greens/yellows/blues/purples
  as CSS variables, with `--accent` (bold blue) driving the whole site's highlight color.
- Font: Monaspace Argon (Light/Medium/SemiBold/SemiWideBold/Bold), loaded locally via
  `@font-face` and preloaded before the page appears so text doesn't reflow once it loads.

### Intro sequence
- A power-on screen (`PreBoot.tsx`) → a fake kernel boot log (`Boot.tsx`) → a staggered,
  GPU-cheap screen-tear transition → the page itself, with the name falling in first and
  every other line falling in after it.
- An "intro ON/OFF" switch (top-left, `AnimToggle.tsx`) skips all of this; the choice is
  remembered in `localStorage`, and `prefers-reduced-motion` is respected by default.
- Font preload is capped at 2 s (`frontend.tsx`) so a slow network never blocks the page.
- `BUN_PUBLIC_DISABLE_BOOT=true` (see `.env.template`) removes the whole intro for good: no power-on
  screen, boot or entrance animation, no intro switch, and no mention of it in the tutorial.

### Page sections (`Portfolio.tsx`)
1. **whoami** — name, a short personal story (computers from a young age, discovering
   OSINT through Bellingcat, then pentesting, then low-level dev), and a closing
   internship/apprenticeship search line.
2. **links** — LinkedIn, GitHub, Root-Me, HackTheBox, TryHackMe, CryptoHack, and an
   Email entry that copies the address to the clipboard with a toast confirmation
   (`CopyToast.tsx`) instead of opening a mail client.
3. **skills** — grouped rows (languages, reversing, systems, services, security, network),
   each item a hoverable glossary term.
4. **projects** — 11 projects, each opening a `ProjectWindow` with a plain-language
   description, a detailed "what I learned," stack, categories (offensive security,
   graphical project, system administration…), state/status, repo link, and an
   enlargeable picture (`PictureWindow.tsx`). On the frontpage each entry has one
   grey line below the row: languages/tools on the left, categories right-aligned
   under the status tag (they stack on narrow screens).
5. **hackathons** — same window mechanism as projects, with extra metadata (organizer,
   date, duration, location); currently one entry (42 × DINUM, "PassOn"). The section
   renders only when `HACKATHONS.length > 0`, so it disappears if emptied.
6. **contact** — Name / Email / Message form (`ContactForm.tsx`), each field showing its
   character limit next to its label. Cloudflare Turnstile is loaded explicitly
   (`render=explicit`, with retry if the script is blocked) and the widget token is sent
   as `turnstileToken` to the external API.

### Interactive features
- **Glossary** (`Term.tsx`, `Glossary.tsx`): ~110 terms — acronyms, platforms, people —
  each with a hover/tap/focus definition card and a source link. Entries are
  FR/EN-localized with optional aliases.
- **Places** (`Place.tsx`, `Places.ts`): location names (Le Havre, Paris, Isle of Oléron)
  open a small interactive Leaflet/OpenStreetMap window instead of a text card.
- **First-visit tutorial** (`Tutorial.tsx`): a five-step guided tour (language, intro
  switch, technical words, projects, contact form), shown once (`localStorage` flag).
- Keyboard support (focus traps, Escape to close, `:focus-visible`) and
  `prefers-reduced-motion` handling run throughout, not just the intro.

### Server (`src/index.ts`)
- Routes: `/` (the portfolio) and `/teapot` (easter egg). Everything else falls through
  to a `fetch` handler that serves `src/errors/<status>.html`.
- The site is read-only: non-GET/HEAD → 405, URLs > 2048 chars → 414, malformed
  %-encoding → 400, any path containing a dotfile segment (`.env`, `.git`, …) → 403,
  the rest → 404. Do **not** add a `"/*"` catch-all route — the fall-through is what
  makes those guards work.

## File layout

```
src/
  index.ts            Bun server (routes, error pages)
  index.html          HTML shell (loads frontend.tsx)
  index.css           All styling (palette, fonts, layout, animations)
  frontend.tsx        React entry point (font preloading, boot/page state machine)
  errors/             One <status>.html page per served error code (400–429, incl. 418)
  assets/             favicon/, fonts/ (Monaspace Argon), images/ (logo/, preview/)
  components/
    Portfolio.tsx     Main page: content data, layout, state
    Boot.tsx          Kernel-log boot sequence + screen-tear animation
    PreBoot.tsx       Power-on screen
    Tutorial.tsx      First-visit guided tour
    AnimToggle.tsx    Intro-animation ON/OFF switch + its hook
    Lang.tsx          EN/FR switch + its hook (default FR, remembered)
    Term.tsx          Glossary tooltip system
    Glossary.tsx      Glossary entry data (~110 terms)
    Place.tsx         Map tooltip system (Leaflet)
    Places.ts         Map entry data (coordinates, zoom, labels)
    ProjectWindow.tsx Modal shown for a project or hackathon
    PictureWindow.tsx Enlarged picture modal (opened from ProjectWindow)
    ContactForm.tsx   Contact form + Turnstile integration
    CopyToast.tsx     "Copied to clipboard" toast with a draining progress bar
    images.d.ts       Type declarations for image imports (*.svg, *.png, …)
```

## Adding a project picture

String paths in `Portfolio.tsx` (e.g. `picture: "../assets/logos/x.svg"`) will 404 even
if the file exists — Bun only serves imported assets. Put the file in
`src/assets/logos/` (or `images/`) and `import` it at the top of `Portfolio.tsx`
(see `midonaPicture`). The project window falls back to a text-only layout when
`picture` is `""` or missing.

## Known loose ends

- Six of the eleven projects have no picture yet (`picture: ""` in `Portfolio.tsx`).
- The PassOn hackathon has no picture asset yet.
- The real Cloudflare Turnstile site key / secret key still need to be set
  (`BUN_PUBLIC_TURNSTILE_SITE_KEY` on the frontend — see `.env.template`; the test key
  in the template always passes and must not reach production — and a secret on the
  external API side).
