# Tyler Quach — Portfolio Build Spec

Status: Approved starting brief, authored by Tyler prior to this session. Captured here verbatim (with a few previously-open implementation choices resolved below) as the design of record before implementation planning.

## Concept, in one paragraph

A CS portfolio framed as a personal streaming profile. The whole site behaves like opening someone's public profile in a music app: a hero banner with your name and a play button, and every major section of your life/work — About, Projects, Experience, Skills, Travel — is its own "playlist" you can browse into. It's built to read fast for recruiters (everything scannable from the home screen) while still making room for a real personal section (Travel Log) that isn't just resume content.

Non-negotiable design values, in priority order:

1. Recruiter-scannable in under 30 seconds from the home screen.
2. Feels like a person built it, not a template — avoid generic SaaS/AI-generated polish.
3. The music-app metaphor is structural, not decorative — it should organize real navigation, not just skin a normal portfolio.
4. Simple to build and fast to load. No unnecessary animation or dependencies.

## Site architecture

```
/                       Home ("Profile" page)
/playlist/about         About Me playlist
/playlist/projects      Projects playlist
/playlist/experience    Experience playlist
/playlist/skills        Skills playlist
/playlist/travel        Travel Log playlist ("On the Road")
```

Each `/playlist/[slug]` route shares one layout (track-list view) but renders different track data and, for Travel, a different track detail template (see Travel Log section).

## Design direction

### What to avoid (learned from earlier mockup feedback)

- No filler gradients as "cover art." Every earlier mockup used flat color gradients as placeholder thumbnails for projects/playlists — this reads as generic AI output. Real builds should use actual project screenshots, real photos (Travel), or simple custom iconography — never a decorative gradient standing in for content. Where real assets aren't available yet, use a clearly-labeled placeholder (dashed border + "[photo]" label), not a pretty gradient that pretends to be finished.
- No uniform card grids everywhere. Don't repeat the same rounded-corner card at the same size across every section. Vary size, break the grid intentionally (e.g., one large + several small), let the Travel Log section look visually different from the Projects section.
- No generic placeholder copy in the final build. `[MOCK: ...]` markers are fine during scaffolding, but nothing with brackets should ship. Copy should sound like an actual person talking, not marketing copy.
- No emoji, no default Inter/Roboto/Arial-only typography, no left-border-accent info cards. These are common tells of AI-generated design.

### Palette direction: "adventurous, open-hearted"

Not corporate-dark, not sterile-light, not neon-cold. Aim for something warm and a little bold — closer to a well-shot travel photo than a tech product.

- Warm neutral base (near-black charcoal for dark surfaces, warm off-white/cream for light surfaces — avoid pure `#000`/`#fff`).
- One saturated, warm accent color (sunset orange/terracotta) — used sparingly and consistently, not as a rainbow of gradient stops.
- Real photography (especially in Travel) should be the main source of color and life on the page — the UI chrome should be quiet enough to let photos do the work.
- Generous whitespace/negative space; don't cram every shelf edge-to-edge.

Starting palette (adjust freely once real photos are in hand):

```css
--bg:            #14110d;   /* warm near-black, dark surfaces */
--bg-elevated:   #1e1a15;
--bg-light:      #f6efe4;   /* warm cream, light surfaces / cards on dark bg */
--text-primary:  #f3ede2;
--text-muted:    #a89e8d;
--accent:        #e0703a;   /* warm terracotta/sunset orange */
--accent-hover:  #ec8355;
--success:       #7fb896;   /* used sparingly, e.g. "open to work" indicator */
```

### Typography

- Distinctive UI/body sans, resolved to **Space Grotesk** (not Inter/Roboto/Arial).
- Serif accent, resolved to **Source Serif 4**, reserved for Travel Log post titles and the About Me playlist to signal a shift into personal/editorial tone.
- Type scale, restrained: hero name ~48–56px, section headers ~18–22px, body ~14–16px, meta text ~12px.

### Motion

- Hero: one subtle entrance (fade/slide up). Static image for v1; structured so a background video can swap in later without restructuring.
- Sidebar playlist accordion: smooth expand/collapse (height auto-animate, ~200ms ease).
- Hover states on tracks/cards: subtle background shift + slight scale on cover art, nothing more.
- Transport controls (play/pause/prev/next in the player bar): stretch goal, built after the static version — see "Player bar interactivity" below.
- No 3D globe, no animated flight paths for v1 (explicitly descoped).

## Global components

### Sidebar (persistent, left rail)

- Logo/mark + name at top.
- "Home" link.
- "Playlists" section — one row per playlist (About Me, Projects, Experience, Skills, Travel Log).
- Each playlist row is expandable/collapsible (accordion), like a project → chat-list nesting:
  - A chevron/disclosure control sits to the right of each playlist name.
  - Clicking the chevron (not the label) expands inline, in place, to show that playlist's top 3 items.
  - Clicking the playlist's main label (not the chevron) navigates to the full `/playlist/[slug]` page.
  - Clicking a sub-row deep-links straight to that track's detail view.
  - Only one playlist expanded at a time (accordion, not independent toggles).
- Small "open to work" status pill pinned to the bottom of the sidebar.

### Hero (home page only)

- Large banner area. v1: static background image (a real photo, ideally travel-related). Structured to swap in a muted looping video later without restructuring.
- Bottom-left overlay: play button (circle, visual anchor — doesn't need real playback), name, one-line tagline.
- Bottom gradient scrim over the image so overlay text stays legible regardless of image content.

### Playlist card (home page "Playlists" shelf)

- Cover art: real image/screenshot, not a gradient.
- Title + track count below.
- Vary size for at least one card (Travel Log larger than the rest) to break grid uniformity.

### Track row (inside a playlist's full view)

- Index number, small cover thumbnail, title, subtitle/meta (stack for Projects, dates for Experience, duration-equivalent for Travel), optional right-aligned meta (time/duration).
- Clicking a row expands or navigates to a detail view (case-study style: problem, approach, result for Projects; the story for Travel).

### Player bar (bottom)

- Shows "currently playing" track (whatever's focused).
- Prev / play-pause / next controls that move focus between tracks in the open playlist.
- **Resolved:** ship the static version (bar with placeholder "now playing" state) in v1; wire up real prev/next/focus-tracking interactivity as a stretch goal once the core pages are done.

## Data model

Content lives in typed data files (TypeScript objects/modules) that components render from — not hardcoded into JSX.

```ts
// content/projects.ts
export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  stack: string[];
  role?: string;
  dateRange: string;
  coverImage: string;
  featured?: boolean;
  writeup: {
    problem: string;
    approach: string;
    result: string;
  };
  links?: { label: string; url: string }[];
}

// content/experience.ts
export interface ExperienceEntry {
  slug: string;
  role: string;
  company: string;
  dateRange: string;
  location?: string;
  summary: string;
  highlights: string[];
}

// content/skills.ts
export interface SkillEntry {
  name: string;
  category: "language" | "framework" | "tool" | "other";
  proficiency?: number; // 1-5, optional
}

// content/travel.ts — each entry is one "track" = one trip
export interface TravelEntry {
  slug: string;
  place: string;
  dateRange: string;
  coordinates?: [number, number];
  coverPhoto: string;
  story: string;
  photos?: string[];
}

// content/about.ts
export interface AboutTrack {
  slug: string;
  title: string;
  body: string;
}
```

## Page-by-page spec

### Home (`/`)

- Sidebar + Hero.
- Latest Release — single large card featuring the most recent project (latest `dateRange` from `projects.ts`).
- Top Tracks — mixed list (not grid) of 5-6 items pulled from featured projects + experience entries, numbered like a tracklist.
- Playlists shelf — cards for About, Projects, Experience, Skills, Travel Log. Travel Log card visually larger than the rest.

### About Me playlist

- Tracks are short first-person pieces, not project entries (e.g. "Where I'm From", "Why CS", "When I'm Not Coding").
- Each track expands to show the full paragraph.
- Serif accent font used here.

### Projects playlist

- Standard track-row list, each row expandable into the problem/approach/result write-up.
- Sort by `featured` first, then by date.

### Experience playlist

- Track rows from `experience.ts`. Expand into role summary + highlights (bulleted achievements).

### Travel Log playlist ("On the Road") — the one section that looks different

- No plain track-row list here — explicitly meant to feel more personal/editorial than the rest of the site.
- Lead with a visual anchor for the whole playlist — a simple map graphic showing pins for visited places (static image or lightweight map library; no 3D globe/animation).
- Below the map: an asymmetric feed, not a uniform grid — mix larger photo-forward entries with smaller text-forward ones. Each entry ("track") = one trip:
  - Cover photo (real photo required here — this is the one place a placeholder gradient is not acceptable even at mock stage; use an explicitly labeled dashed/empty placeholder instead).
  - Place name + date range (standing in for "track title" + "duration").
  - Short first-person story, expandable to full length + additional photos.
- Each entry still fits the sidebar accordion and the player bar's prev/next, but the visual template for this playlist is unique to it.

### Skills playlist

- Track rows from `skills.ts`, grouped by category. Optional proficiency indicator (subtle bar/dot scale) — restrained, not a busy "equalizer" visual.

## Tech stack

- Framework: Next.js (App Router), React, TypeScript.
- Styling: **resolved to Tailwind CSS** for build velocity.
- Content: local TS data files as specified above — no CMS for v1.
- Images: real assets under `/public`, referenced by path in data files; Next's built-in `<Image>`, no extra optimization pipeline.
- Deployment: Vercel is the path of least resistance for Next.js, but not required — not part of this build phase.

## Explicitly descoped for v1

- Animated 3D globe / flight-path or driving-route animations between travel destinations.
- Real audio/music playback — the "player" is a visual metaphor only.
- CMS or admin panel for editing content.
- Auth, comments, or any backend beyond static content.

## Open items and how this build handles them

These were open questions for Tyler in the original brief. None of them block scaffolding — each has a stated fallback so the build can proceed now and swap in real content later:

1. **Real travel content** (2-3 real places + one real trip story) — not yet supplied. Scaffold with clearly-marked `[MOCK: ...]` placeholder entries in `content/travel.ts` and dashed-border "[photo]" placeholders in place of images.
2. **Real project details** — not yet supplied. Scaffold with 3-4 `[MOCK: ...]` project entries covering a plausible range (a solo project, a team project, something with real stack variety) so the layout has realistic content to prove itself against.
3. **Real experience details** — not yet supplied. Scaffold with 1-2 `[MOCK: ...]` experience entries.
4. **Real photography** — not yet supplied. Use dashed-border "[photo]" placeholders everywhere a real photo is required (never a gradient).
5. **Final palette** — using the starting palette above as final for scaffolding; easy to retune later from `globals.css`/Tailwind config once real photos exist.
6. **Player bar interactivity** — resolved above: static chrome first, real prev/next/focus wiring as a stretch goal.

All `[MOCK: ...]` content must stay easy to find (grep-able) and easy to swap — isolated to the `content/*.ts` files, never baked into components.
