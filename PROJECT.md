# Personal Website + "Ask About Me" Chatbot

Living project doc. Amend freely as decisions change — Claude Code reads this at the start of future sessions to pick up context.

## Goal

A personal website to send to recruiters/hiring managers with:
1. Standard portfolio content (about, experience, projects, skills, resume/links)
2. A chatbot recruiters can ask questions like "does Alex have Excel experience?" and get grounded answers pulled from a real bio/facts document

## Decisions Made

| Area | Decision |
|---|---|
| Visual style | **Revised 2026-09-03.** The first pass was dark with violet/cyan gradients — rejected as looking like generic AI-slop. Now: light warm paper background (`#faf9f7`), near-black text, one strong brand color (deep navy `#13456b`), Inter throughout, real headshot instead of abstract graphics, left-aligned asymmetric layout instead of centered text walls, short plain-language paragraphs with no buzzwords. |
| Motion | Tasteful animations (scroll-triggered fades/slides, hover states, smooth transitions, subtle parallax on the hero photo, rules that draw themselves in under section labels) — not a showpiece, not bare either |
| Imagery | Real photo only. Deliberately **no** stock clipart or illustration: random internet clipart carries licensing risk on a public site, and abstract graphics are exactly what the redesign brief was trying to get away from. Small line icons (lucide-react) carry the visual load instead. |
| Framework | Next.js + React + TypeScript + Tailwind CSS + Framer Motion (see rationale below) |
| Content editing | You're comfortable with light code / prompting Claude Code, but want content easy to touch — site copy and the chatbot's facts doc will live in plain Markdown/JSON files, not buried in components |
| Chatbot grounding | Single context doc (not RAG) — one well-written facts/bio file gets stuffed into the system prompt on every request. Simpler, cheaper, easy to keep current |
| Chatbot model | Claude Haiku 4.5 (`claude-haiku-4-5`) — $1/$5 per MTok. Capable enough for grounded Q&A over a bio doc; prompt caching on the system prompt cuts input cost ~90% on repeat traffic |
| API budget | Under $5/month — Haiku 4.5 + caching + a rate limit should keep this comfortably under $1-2/month at low-moderate traffic |
| Hosting | Not decided yet — Vercel is the natural fit (free tier, trivial Next.js deploys, easy custom domain). Revisit once site is built |
| Domain | Not decided — see Domain Name Suggestions below |
| Sections | Hero/intro + About, Experience/work history, Projects/portfolio, Skills + Resume download + LinkedIn/GitHub/contact links |

## Content — Alexander Scavone

Source: resume (`Alexander Scavone Resume (37).pdf`) + `KM Internship Highlights.pdf`, both provided directly in chat. **Note:** you mentioned adding background info to "Claude memory" — I checked this project's local memory store and it's empty. That memory system is specific to Claude Code and isn't shared with claude.ai's chat memory feature, so I can't see whatever you added there. If there's more you want the chatbot to know, paste it directly in chat and I'll fold it in.

**Basics**
- Name: Alexander (Alex) Scavone
- Email: as2446@usnh.edu (resume) / ascavone64@gmail.com (personal — confirm which you want public)
- Phone: (201) 788-8235 — confirm if this should be public on the site (probably not; fine for resume PDF only)
- LinkedIn: [linkedin.com/in/alex-scavone](https://www.linkedin.com/in/alex-scavone/)
- GitHub: none yet — will add later
- Positioning: Information Systems & Business Analytics student who wants to stay ahead of the curve by actively using AI tools, not just studying about them

**Education**
- University of New Hampshire, Paul College of Business and Economics, Durham, NH
- B.S. Business Administration — Information Systems & Business Analytics, Class of 2027
- GPA 3.7, Dean's List (High Honors)
- Relevant coursework: Business Analytics & Statistics, Management Information Systems, Financial & Managerial Accounting, Programming for Business, Database Management

**Experience**
1. **Konica Minolta Business Solutions** — Ramsey, NJ — Data Analyst Intern — June 2026–Present
   - Built data models, dashboards, and reports in Looker for cross-functional decision-making
   - Partnered with data engineers/analysts to translate business requirements into data solutions
   - Used SQL + data engineering principles to analyze pipelines and validate a single source of truth
   - Wrote data documentation and end-user guides to streamline analytics workflows
   - **Standout project — Confluence Reorganization**: reorganized an 800-page Confluence space in one week using an AI-driven workflow (Claude in VS Code + Confluence Rovo AI + Confluence API) that auto-classified and sorted pages into a defined structure from zero prior organization; eliminated 5-10 min/day of documentation searching for a 15+ person team; highly accurate auto-classification with minimal manual correction
   - **Looker/dashboarding**: resolved ~10 Looker support tickets while ramping up; independently built a dashboard tracking software update vulnerabilities across 4,800+ machines nationwide, used by the Service Intelligence team for proactive risk management
   - **AI Sales Alert Demo (innovation proposal)**: conceived and built a working prototype (Python + Claude in VS Code) that detects usage spikes in backend equipment data and auto-generates sales-ready lead cards (customer/account details, machine info, custom talking points, upgrade recommendation); presented internally and recognized as a model example of AI-driven work solving real business problems; slated to present to broader management
2. **UNH Sports Analytics Lab** — Durham, NH — Data Analyst — August 2025–Present
   - Analyzed 100,000+ ticketing/attendance records to find fan behavior trends and engagement drivers
   - Designed data visualizations and performance dashboards for athletic department leadership
   - Presented findings to stakeholders with recommendations to boost engagement and optimize marketing
   - Applied statistical analysis, data cleaning, and BI techniques for evidence-based decisions

**Skills**
- Data & Analytics: SQL (queries, joins, aggregations), Excel (dashboards, pivot tables, modeling), Looker (BI reporting)
- Business & Analytics Concepts: sports analytics frameworks, fan engagement tracking, consumer behavior analysis, business process improvement
- AI/Applied AI: hands-on building with Claude (VS Code integration) for workflow automation, document classification, and prototype tools — this is a differentiator, should be visible on the site, not just the chatbot
- Professional: insight storytelling, cross-functional collaboration, written & verbal communication, rapid technical onboarding

**Draft hero/tagline** (placeholder — tweak freely):
> "Business Analytics student turning data into decisions — and using AI to stay ahead of a field that moves faster every semester."

## Domain Name Suggestions

Given the name and the AI/analytics angle:

| Domain | Vibe | Est. cost/yr |
|---|---|---|
| `alexscavone.com` | Safest, most recruiter-standard choice | ~$12-15 |
| `alexscavone.dev` | Signals technical/builder identity | ~$12-15 |
| `alexscavone.ai` | Leans into the AI-fluency angle directly | ~$70-100 (`.ai` domains are pricier) |
| `ascavone.com` | Shorter, still professional | ~$12-15 |

Recommendation: **`alexscavone.com`** as the primary (safest for a recruiter-facing site), unless you want to spend more to make the `.ai` statement. Availability needs to be checked at purchase time (Vercel, Namecheap, or Cloudflare Registrar all work — Vercel is simplest since hosting is already there).

## Architecture

- **Frontend**: Next.js (App Router) + TypeScript + Tailwind + Framer Motion for animation. Deploys cleanly to Vercel.
- **Chatbot backend**: A Next.js API route (server-side only) holds the Anthropic API key and calls Claude Haiku 4.5. The bio/facts doc is injected into the system prompt with `cache_control: ephemeral` so it's cheap on repeat calls.
- **Content**: Bio/facts doc for the chatbot lives at `content/about-me.md` (plain text, easy for you to update — no code changes needed to change what the bot knows). Site copy (About text, experience entries, project entries) lives in simple data files (e.g. `content/experience.json`, `content/projects.json`) rather than hardcoded in components.
- **Abuse protection**: basic rate limiting on the chat API route (per-IP, e.g. via Upstash Redis free tier or a simple in-memory/edge limiter) plus a capped `max_tokens` per response, so a bad actor can't run up the bill.
- **Secrets**: Anthropic API key stored as a Vercel environment variable, never shipped to the client.

## Build Plan / Model & Effort Guidance

*(This is about which Claude Code model/effort to use while **building** the site — separate from the Haiku 4.5 choice above, which is the **runtime** chatbot model.)*

| Task | Recommended model/effort | Why |
|---|---|---|
| Architecture/scaffolding (Next.js setup, folder structure, API route design) | Sonnet 5, default effort (current session) | Well within Sonnet 5's capability; no need to escalate |
| Chatbot backend (API route, caching, rate limiting, prompt design) | Sonnet 5, high effort — bump to Opus 5 if answers feel imprecise or the rate-limit/security logic needs extra scrutiny | Correctness-sensitive (API key handling, cost control) |
| Visual design system (colors, type, layout, animation choices) | Sonnet 5, default — optionally use the `design` skill first to mock up 2-3 visual directions before coding if you want to preview before committing | Design skill gives a visual preview instead of guessing from prose |
| Content/copywriting (About text, project descriptions) | Sonnet 5, default — this is really about your input more than model capability | Needs your real info, not model power |
| Polish pass (responsive bugs, animation timing, accessibility) | Sonnet 5, default | Routine implementation work |

Net: you don't need to switch models mid-project. Current session (Sonnet 5) is capable for effectively everything here; Opus 5 is a reasonable escalation only if the chatbot backend needs deeper scrutiny.

## VS Code Extensions/Tools Worth Installing

- **ESLint** (`dbaeumer.vscode-eslint`) — catch errors as you type
- **Prettier – Code formatter** (`esbenp.prettier-vscode`) — consistent formatting
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`) — autocomplete + hover previews for Tailwind classes
- **Pretty TypeScript Errors** (`yoavbls.pretty-ts-errors`) — makes TS error messages actually readable
- **Error Lens** (`usernamehw.errorlens`) — inline error/warning display
- **GitLens** (`eamodio.gitlens`) — useful once this is under git (recommended — see Open Items)
- **Auto Rename Tag** (`formulahendry.auto-rename-tag`) — JSX tag editing convenience
- Optional: **Vercel** extension for deploy status inside VS Code

## Build Steps

Working through these in order. Check off as completed; each step should leave the site in a runnable state.

- [x] **Step 1 — Scaffold the project.** `create-next-app` (TypeScript, Tailwind v4, App Router, ESLint, `src/` dir), Framer Motion + lucide-react + `@anthropic-ai/sdk` installed. Note: Node.js wasn't installed on this machine — installed Node 24 LTS via winget as part of this step. Next.js 16.3 / React 19.2 landed (newer than typical training data) — checked the bundled `node_modules/next/dist/docs` before writing App Router / Route Handler code to avoid stale API assumptions.
- [x] **Step 2 — Content files.** `content/profile.json`, `content/experience.json`, `content/projects.json`, `content/skills.json`, `content/about-me.md` (chatbot facts doc) all written from the resume + KM highlights doc.
- [x] **Step 3 — Design pass.** Dark, bold theme: near-black background, violet→cyan gradient accent, Space Grotesk for headings (via `next/font/google`) over Geist body text. Tokens defined in `globals.css` via Tailwind v4 `@theme inline`.
- [x] **Step 4 — Build sections.** Nav, Hero, About, Experience, Projects, Skills+Links, Footer — all built with Framer Motion scroll-reveal + hover animations (`src/components/`).
- [x] **Step 5 — Resume asset.** Confirmed `Alexander Scavone Resume (37).pdf` in Downloads matches what was sent in chat; copied to `public/resume.pdf`, wired to Nav/Hero/Skills download buttons.
- [x] **Step 6 — Chatbot backend.** `src/app/api/chat/route.ts` — Claude Haiku 4.5, system prompt built from `content/about-me.md` with `cache_control: ephemeral`, per-IP in-memory rate limit (`src/lib/rateLimit.ts`, 30 req/hr — see its doc comment on serverless limitations), `max_tokens` capped at 500, streaming response.
- [x] **Step 7 — Chatbot UI.** `src/components/ChatWidget.tsx` — floating launcher, streams tokens in as they arrive, starter prompts, error state. Hero's "Ask about me" button opens it too.
- [x] **Step 8 — Local QA.** Type-check, lint, and production build all pass. Verified visually with a scripted Playwright pass (desktop + mobile viewports, chat widget open/send flow) — no console errors, all sections render as designed. The one bug it caught (a lint rule flagging mutation of a streaming-response accumulator in `ChatWidget.tsx`) was fixed. Still can't test real chatbot answers — `ANTHROPIC_API_KEY` in `.env.local` is empty, see Open Items.
- [ ] **Step 9 — Deploy.** Push to GitHub, connect to Vercel, set `ANTHROPIC_API_KEY` env var, confirm production build works.
- [ ] **Step 10 — Domain.** Buy chosen domain, point DNS at Vercel, verify HTTPS.
- [ ] **Step 11 — Iterate.** Add GitHub link once it exists, swap in real headshot, tune copy, add more projects.

## Environment Notes

This machine had neither Node.js nor Git installed at project start — both were installed via `winget` during Step 1/8 (`OpenJS.NodeJS.LTS` → Node 24.19.0, `Git.Git` → 2.55.0). Local git identity was set to `Alexander Scavone` / `ascavone64@gmail.com` (change with `git config --global user.email` if you'd rather use your school address or a GitHub-specific one before pushing anywhere public).

## Open Items — Need From You

- [ ] **`ANTHROPIC_API_KEY`** — `.env.local` has an empty placeholder. Get a key from [console.anthropic.com](https://console.anthropic.com) (API Keys section) and paste it into `.env.local` as `ANTHROPIC_API_KEY=sk-ant-...` so we can actually test the chatbot's answers locally. This also needs to be set as an env var on Vercel at deploy time (Step 9).
- [ ] **Public contact info** — currently using `as2446@usnh.edu` as the public "Email me" link (your school address). Prefer `ascavone64@gmail.com` instead, both, or a contact form? Phone number is not shown on the site (resume-only), confirm that's right.
- [ ] **Headshot/photo** — hero is currently text-only. Send a photo whenever it's ready and I'll add it.
- [ ] **Domain decision** — go with `alexscavone.com`, another option from the shortlist above, or hold off until you've seen the live site?
- [ ] **GitHub account** — needed before Step 9 (Vercel deploys from a GitHub repo). Let me know your GitHub username/handle once you've made one, or if you'd rather deploy straight from the CLI without GitHub for now.
- [ ] Anything else you wanted pulled from claude.ai's memory — since I can't reach that from here, paste it directly and I'll add it to the content section above.

## Redesign log — 2026-09-03

First visual pass was rejected (dark theme, purple/cyan gradients, glowing accents). Rebuilt with:

- **Light, calm palette** — warm off-white page, one navy brand color, no gradients anywhere.
- **Real headshot** in the hero (`public/headshot.jpg`), with a subtle offset tint block and a light parallax drift on scroll.
- **Left-aligned, asymmetric layout** — 12-column grids, side rails, quick-facts column beside the About text, dates column beside each job. No centered text blocks.
- **Plainer copy** — buzzwords cut, paragraphs shortened to 2-3 sentences, bullets trimmed to the strongest few per role. Contact section now states plainly what he's looking for (summer 2027 internship).
- **Inter** as the single typeface, replacing Space Grotesk + Geist.
- **New interactive "Ask me anything" panel** mid-page with clickable example questions that open the chatbot pre-filled — the site's one live, playable feature.
- Sections renamed for a more human read: "Projects" → "Work", plus a dedicated "Contact" section.

## Status

Steps 1-8 done: project scaffolded, content written, dark bold-and-modern design built, chatbot backend + UI wired up, verified visually with no console errors (desktop + mobile), committed to a local git repo. Blocked on an Anthropic API key to verify real chatbot answers before deploying. Next: get the key, do a real Q&A test pass, then move to Step 9 (deploy).
