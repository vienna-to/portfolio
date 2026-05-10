# SPEC.md — Vienna To · Maximalist Editorial Portfolio

> Final implementation spec. All decisions in this file are locked unless explicitly changed by Vienna.
> Companion plan file: `~/.claude/plans/image-1-image-2-starry-fox.md`

---

## 1. Project Overview

A one-page scrolling personal portfolio for **Vienna To**, a UI/UX & Digital Designer. The site lands between **polished + hireable** (so agency / brand / creative-studio recruiters can navigate it) and **maximalist editorial** (so it doesn't read as a generic SaaS template).

The reference images establish two poles:
- **Image #1 (clean minimal portfolio):** structural skeleton — sticky nav, hero with greeting/name/title/CTAs, "Available for New Projects" card, scroll indicator.
- **Image #2 (maximalist graphic designer hero):** visual energy — oversized "VIENNA TO" typography fully overlapping a photo area, retro-editorial palette, repeated discipline labels, handwritten "Est. 2022" accent.

**Rule for the build:** Maximalism is **front-loaded** in Hero + Contact. Body sections (Design Work, Campaigns, Experience, Why Me) stay structured so case studies remain scannable.

---

## 2. Brand & Positioning

| Field | Value |
|---|---|
| Name | Vienna To |
| Mark / monogram | "VT" — used in nav and favicon |
| Primary title | **UI/UX & Digital Designer** |
| Positioning | Polished + hireable, with personality |
| Primary audience | Agency / brand / creative studio recruiters |
| Vibes to avoid | Generic SaaS / Linear-clone clean; overly feminine / pastel / soft |
| Location | Southern California / LA area |
| Tone | Confident, direct, creative, not corporate |

### Conflict rule

When maximalist visuals and recruiter readability collide:
- **Hero + Contact:** visuals win.
- **Design Work, Campaigns, Experience, Why Me:** readability wins.

---

## 3. Site Type

Single-page website, section-based smooth-scroll navigation. No separate routes.

**Section order (final — leads with work):**

1. Home / Hero — `#home`
2. Design Work — `#design-work`
3. Campaigns — `#campaigns`
4. Experience — `#experience`
5. Why Me — `#why-me`
6. Contact — `#contact`

The nav order matches.

---

## 4. Visual System

### Palette mood: Retro editorial

Warm red dominant, cream + ochre yellow + ink blue as accents, near-black for text.

```css
--red:       #E63329;  /* warm, slightly orange — not pure red */
--deep-red:  #B5251D;
--ochre:     #E8B441;
--ink-blue:  #1F3A8A;
--cream:     #FAF3E3;
--paper:     #FFFDF7;
--ink:       #16110D;
--gray:      #5A4F47;
```

Body text on cream/paper backgrounds: `--ink`. Body text on red backgrounds: `--cream` or `--paper`. Verify WCAG AA contrast at body sizes; bump red to `--deep-red` for any small text on cream.

### Typography

| Role | Font | Notes |
|---|---|---|
| Display serif | **Bodoni Moda** (preferred) or **Abril Fatface** | Oversized, editorial. Used for "VIENNA TO" hero, section headings, Contact poster. |
| Body sans | **Inter** (preferred) or **Manrope** | Body copy, nav, cards, labels. |
| Script accent | **Caveat** or **Homemade Apple** | Used **only** for "Est. 2022" and one signature flourish in Contact — max 2 uses site-wide. |

Headings should feel like graphic elements, not just text. The hero "VIENNA TO" must dominate the viewport on desktop.

### Editorial flourishes

- **Sticker badges** on Design Work cards with subtle hover wiggle.
- **Giant background section labels** behind each section heading (e.g., "DESIGN WORK", "CAMPAIGNS", "WHY ME") — low-opacity, editorial backdrop typography.
- **Handwritten/script accents** for "Est. 2022" + one signature in Contact.
- **No marquee.** Intentionally dropped.
- **No self-as-project** card. The site doesn't list itself as a Design Work entry.

---

## 5. Hero Composition

- Oversized **"VIENNA TO"** typography **fully overlapping** the hero photo area (Image #2 treatment).
- Photo area starts as a **designed placeholder block** — color-blocked composition that reads as intentional, not "missing image." It must support a future photo swap **without redesign**, accommodating either a face-prominent portrait or a figure/desk crop.
- **Repeated discipline labels:** `UI/UX DESIGNER · DIGITAL DESIGNER · BRAND BUILDER`
- **Location label:** `Based in Southern California`
- **Handwritten accent:** `Est. 2022`
- **Hero bio:**
  > "I work between product, brand, and storytelling, creating sharp visuals and turning ideas into digital experiences."
- **Primary CTA:** "View My Work" → scrolls to `#design-work`
- **Secondary CTA:** "Get in Touch" → scrolls to `#contact`
- **"Available for New Projects" badge** — top-right card area, like Image #1. Driven by a hardcoded boolean in `data/profile.ts`; toggle when status changes.
- **Scroll indicator** at the bottom.

### Mobile hero

Mobile gets a **re-laid-out composition**, not a scaled-down desktop hero. Stacked layout, photo as full background or full-width block, type sized to viewport. Other sections collapse to a single column.

---

## 6. Section Content

### 6.1 Design Work

Project cards in a structured grid. **Inline expand** interaction — clicking a card grows it in place to a **medium-depth case study**:

- Problem (1–2 lines)
- Approach
- Role + tools
- 4–6 images
- Outcome with specifics

Initial entries:

1. **UMap** — Founding UI/Product Designer. Mobile + desktop UI mockups. Images flagged as `[insert UMap mockups]` until real exports are provided.
2. **Matcha Pop-Up Brand System** — branding, menu, social, packaging. Real assets available.
3. Additional placeholder slots for future class/freelance work.

Sticker badges per card (hover wiggle). "DESIGN WORK" giant background label.

### 6.2 Campaigns

Magazine tear-sheet / masonry layout. Real assets: marketing/social graphics from internships.

Each card:
- Campaign name
- Type of work
- Short description
- Tools
- Optional metrics
- Color-coded category label (red / yellow / blue)

"CAMPAIGNS" giant background label. **This is the strongest 10-second proof** — it should be the most visually striking body section.

### 6.3 Experience

Editorial timeline with bold date stamps. Each entry includes role, organization, date range, short description, skill tags.

| # | Role | Variant |
|---|---|---|
| 1 | Founding UI/Product Designer — UMap | full |
| 2 | Founder — Matcha Pop-Up | full (entrepreneurship framing — distinct from the brand-system case study in Design Work) |
| 3 | Marketing & Event Operations Intern — HB Entertainment | compact |
| 4 | Marketing Intern — Business Careers in Entertainment Club | compact |

### 6.4 Why Me

**Numbered stats grid** (4 cards):

| Value | Label |
|---|---|
| `3+` | Internships across marketing, events, and product |
| `1` | Founding designer role (UMap) |
| `1` | Brand built from zero (Matcha pop-up) |
| `Est. 2022` | Years designing |

"WHY ME" giant background label. Positioned as a closer before Contact.

### 6.5 Contact

Full-bleed warm red background — the second poster moment of the site.

- **Headline:** "Have a project, role, or idea? Let's talk."
- **Email:** `viennato737@gmail.com` (mailto button)
- **LinkedIn:** `https://www.linkedin.com/in/viennato/` (opens in new tab)
- **Resume button** → `/Vienna_To_Resume.pdf` (placeholder path; Vienna drops the real PDF into `/public` before deploy)
- One handwritten signature accent
- Yellow/blue accent shapes layered behind the type

---

## 7. Navigation & UX

- **Sticky navbar** with VT mark on the left, section links on the right.
- **Smooth scroll** to sections (no instant jumps).
- **Active section** highlighted in the nav.
- **Floating Contact CTA** (small pill in the corner) appears **only after the hero scrolls past viewport**; hidden during hero.
- **Mobile nav** collapses to a menu.

---

## 8. Motion

**Heavy on the hero, lighter elsewhere.**

| Section | Motion |
|---|---|
| Hero | Scroll-triggered text reveal on "VIENNA TO"; image cutout that animates in |
| Body sections | Fade-in + subtle y-translate on scroll entry |
| Project cards | Hover lift; sticker badge wiggle |
| Contact | Text reveal on enter |

**Hard requirement:** respect `prefers-reduced-motion`. Use Framer Motion's `useReducedMotion` and disable all non-essential animations when set. No parallax that hurts readability, no 3D, no autoplay.

---

## 9. Responsive Design

| Breakpoint | Behavior |
|---|---|
| Mobile (≤640px) | Hero re-laid-out (not scaled); single-column body sections; tappable CTAs; no horizontal overflow |
| Tablet (~768–1024px) | Two-column areas collapse cleanly |
| Desktop (≥1280px) | Hero type genuinely oversized; body sections feel structured |

---

## 10. Accessibility

- Respect `prefers-reduced-motion` (hard requirement).
- Visible, **designed** focus rings on all interactive elements.
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section id="…">`, `<footer>`.
- Alt text for every image (data-driven via TS interfaces).
- WCAG AA contrast on all text; verify warm red on cream specifically.
- Skip-to-content link.

---

## 11. SEO / Meta

- `<title>`: "Vienna To — UI/UX & Digital Designer"
- Meta description: hero bio
- Favicon: VT monogram (SVG)
- OG image: 1200×630 export of the hero (typography over the placeholder block)
- No JSON-LD (overkill for scope)

---

## 12. Technical Implementation

### Stack
- **Vite + React + TypeScript**
- **Tailwind CSS** with custom theme tokens for the palette + display serif
- **Framer Motion** for animations
- **Lucide React** for icons

### Deployment
- **Vercel** — push to GitHub, auto-deploy

### Folder structure

```txt
portfolio/
  public/
    Vienna_To_Resume.pdf       # placeholder — Vienna drops the real file
    favicon.svg                # VT monogram
    og-image.png               # 1200×630 hero export
  src/
    assets/
      images/
        matcha/                # real assets ready
        campaigns/             # real assets ready
        umap/                  # placeholders flagged
    components/
      layout/
        Navbar.tsx
        FloatingContactCTA.tsx
        SectionHeading.tsx     # renders giant background label
      sections/
        HeroSection.tsx
        DesignWorkSection.tsx
        CampaignsSection.tsx
        ExperienceSection.tsx
        WhyMeSection.tsx
        ContactSection.tsx
      cards/
        ProjectCard.tsx        # with inline-expand state
        ExperienceCard.tsx     # full + compact variants
        CampaignCard.tsx
        StatCard.tsx           # numbered Why Me cards
      ui/
        Button.tsx             # primary/secondary variants
        Badge.tsx              # Available for New Projects
        StickerBadge.tsx       # hover-wiggle variant
        ScrollIndicator.tsx
    data/
      profile.ts               # name, title, bio, location, email, linkedin, resume path, availability flag
      experience.ts
      projects.ts
      campaigns.ts
      stats.ts
    hooks/
      useReducedMotion.ts
      useScrolledPastHero.ts   # controls FloatingContactCTA
    styles/
      index.css
    types/
      content.ts               # Project, Experience, Campaign, Stat interfaces
    App.tsx
    main.tsx
```

### Data types (`src/types/content.ts`)

```ts
export type Project = {
  slug: string;
  title: string;
  category: 'Brand System' | 'Product UI' | 'Web' | 'Other';
  role: string;
  tools: string[];
  problem: string;
  approach: string;
  outcome: string;
  cover: string;       // path
  images: string[];    // 4–6 case study images
  alt: string;
};

export type Experience = {
  role: string;
  organization: string;
  dateRange: string;
  description: string;
  tags: string[];
  variant: 'full' | 'compact';
};

export type Campaign = {
  title: string;
  type: string;
  description: string;
  tools: string[];
  image: string;
  alt: string;
  metric?: string;
  category: 'social' | 'event' | 'brand';
};

export type Stat = {
  value: string;       // "3+", "Est. 2022"
  label: string;
};
```

---

## 13. Build Phases

1. **Phase 0 — Spec rewrite (this file).** Done.
2. **Phase 1 — Scaffold.** Vite + React + TS + Tailwind + Framer Motion install; theme tokens; font loading; base layout; navbar.
3. **Phase 2 — Hero.** Designed placeholder block; oversized type overlap; CTAs; availability badge; scroll indicator; mobile re-composition.
4. **Phase 3 — Body sections.** Design Work (with inline-expand), Campaigns, Experience, Why Me — all wired to typed data files.
5. **Phase 4 — Contact + Floating CTA.** Full poster Contact section + post-hero floating CTA.
6. **Phase 5 — Motion.** Framer Motion entrances, hover states, sticker wiggle, reduced-motion guard.
7. **Phase 6 — Polish.** A11y audit, SEO meta, OG image, favicon, Vercel deploy config.

---

## 14. Verification

**Run locally:**
```bash
npm install
npm run dev
```

**Manual golden-path checks:**
- Hero renders with oversized type overlapping the placeholder block; "VIENNA TO" dominates the viewport.
- Nav links smooth-scroll in this order: Home → Design Work → Campaigns → Experience → Why Me → Contact.
- "View My Work" CTA scrolls to Design Work; "Get in Touch" scrolls to Contact.
- Project card click expands inline to a medium-depth case study; click again collapses.
- Floating Contact CTA appears only after hero scrolls past viewport.
- Availability badge shows "Available for New Projects".
- Contact section: email opens mail client; LinkedIn opens in a new tab; resume button hits `/Vienna_To_Resume.pdf` (404 OK until file is added).

**Responsive checks:**
- Mobile (≤640px): hero re-laid-out (not scaled); no horizontal overflow; CTAs tappable.
- Tablet (~768–1024px): two-column areas collapse cleanly.
- Desktop (≥1280px): hero type genuinely oversized; body sections structured.

**Accessibility checks:**
- Tab navigation surfaces a visible focus ring on every interactive element.
- OS-level "Reduce Motion" disables heavy animations.
- Lighthouse accessibility ≥95.
- Warm red contrast verified at body text sizes.

**Build / deploy checks:**
- `npm run build` succeeds with no TS errors.
- OG image renders correctly when the deployed URL is shared.
- Favicon (VT monogram) shows in browser tab.

---

## 15. Open Items (Not Build Blockers)

- **Hero portrait/figure photo** — designed placeholder block in use; swap before public launch.
- **UMap mockups** — placeholders flagged in `projects.ts`; replace with real exports.
- **Resume PDF** — `/public/Vienna_To_Resume.pdf` placeholder path wired; Vienna drops the file before deploy.
- **Custom domain** — undecided; Vercel default subdomain is fine for v1.
