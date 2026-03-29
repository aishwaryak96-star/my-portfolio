# My Portfolio

## What this is
A personal portfolio website for Aishwarya Kudtarkar. Built with plain HTML, CSS,
and vanilla JavaScript only. No frameworks, no React, no Tailwind, no build tools.

## About me
- **Name:** Aishwarya Kudtarkar
- **Email:** aishwarya.kudtarkar96@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/aishwarya-kudtarkar-465115154/
- **Role:** Product strategist and analyst in the healthcare tech space
- **Focus:** Insights, root cause analysis, translating complex data into actionable strategies

## Design guidelines
- Clean, minimal, modern aesthetic — professional but warm and personal
- Generous whitespace — nothing should feel cramped
- Fully responsive — must look great on both mobile and desktop
- Cohesive color palette — no random colors (see palette below)
- Sans-serif body type (DM Sans), serif display type (DM Serif Display)
- Subtle animations and transitions to add polish

### Color palette
| Variable          | Value     | Usage                        |
|-------------------|-----------|------------------------------|
| `--bg`            | `#f5f4f1` | Warm off-white background    |
| `--card-bg`       | `#ffffff` | Card backgrounds             |
| `--text-primary`  | `#1a1825` | Near-black with violet tone  |
| `--text-secondary`| `#5c576e` | Muted plum-grey              |
| `--accent`        | `#4f3d6f` | Deep indigo-plum             |
| `--accent-light`  | `#7b5ea7` | Mid-violet (hover/accents)   |
| `--highlight`     | `#c4967a` | Dusty rose / terracotta CTA  |

## Tech constraints
- Plain HTML + CSS + vanilla JavaScript ONLY
- No frameworks, no libraries (except Supabase JS client loaded from CDN)
- No npm, no build steps, no bundlers
- The site must work by simply opening index.html in a browser

## File structure
```
index.html          — main page (hero card + contact section + footer)
styles.css          — all styles
script.js           — all JavaScript (gate logic, Supabase, footer year)
config.js           — Supabase credentials (gitignored — never commit)
config.example.js   — template for config.js (safe to commit)
image.jpeg          — profile photo
.gitignore          — excludes credentials, OS files, editor files, node_modules
.env                — credential reference for future backend use (gitignored)
CLAUDE.md           — this file
```

## Email gate
The site opens with a full-screen email gate (`#pageGate`) that visitors must pass
before seeing the portfolio. The gate shows the profile photo, name, tagline, and an
email input.

**Flow:**
1. First-time visitor sees the gate
2. They enter their email — validated inline with a friendly error (no browser alerts)
3. Button changes to "Welcome!" (green, 750ms)
4. Gate scales up and fades out; portfolio fades in underneath
5. Email is saved to Supabase (fire-and-forget — never blocks the transition)
6. `localStorage` flag (`ak_portfolio_unlocked`) is set — future visits skip the gate

**Error handling:**
- If Supabase is unreachable → visitor still gets through, email silently dropped
- If email already exists in DB (error code `23505`) → treated as success
- If `config.js` is missing or malformed → gate still works, Supabase just won't save

## Supabase integration
- **CDN:** `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`
  Loaded in `index.html` before `config.js` and `script.js`
- **Credentials:** stored in `config.js` (gitignored) as `window.ENV`
  Copy `config.example.js` → `config.js` and fill in real values
- **Table:** `subscribers`
- **Column:** `email` (text, unique constraint)
- **Security:** The Supabase anon key is a public key — safe to ship in client-side
  code. Protect the table with Row Level Security (RLS): allow anonymous INSERT only,
  no SELECT / UPDATE / DELETE.

## What's been built
- **Hero card** — profile photo (circular), name, tagline, intro bio, LinkedIn button,
  Resume button (link to resume URL — update `href` on the `.btn-resume` anchor)
- **Contact section** — email card (mailto link) + LinkedIn card with hover animations
- **Full-screen email gate** — dark premium design, smooth reveal transition
- **Footer** — copyright with auto-updating year via JS
- **Entrance animations** — `fadeUp` on card, photo col, text col (suppressed while
  gate is showing, re-triggered on portfolio reveal)
- **Responsive** — mobile layout tested; gate, cards, and buttons all stack correctly
  below 768px

## To-do / pending
- Replace `href="#"` on `.btn-resume` with the actual resume URL
- Fill in real Supabase URL and anon key in `config.js` (and `.env` for reference)
- Set up RLS on the `subscribers` table in Supabase
