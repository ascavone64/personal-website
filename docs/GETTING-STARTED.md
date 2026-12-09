# Getting Started — Plain-English Guide

This is the "what did we just do and what do I do now" file. `PROJECT.md` has the
full detailed log — this one's the quick version.

## How to see the website right now

The site is already running on this computer. Open a web browser and go to:

**http://localhost:3000**

That's it. You should see your name, your info, your experience, projects, and
skills, with a floating chat button in the bottom right (the chatbot itself isn't
hooked up to real answers yet — we're skipping that for now per your request).

### If that link doesn't load (e.g. you restart your computer)

The site only runs while a little local server is turned on. To turn it back on:

1. Open VS Code in this project folder
2. Open a terminal inside VS Code
3. Type `npm run dev` and press Enter
4. Wait for it to say it's ready, then go to http://localhost:3000

This is only for looking at it on your own computer while we build. Nobody else
can see this link — it's not on the internet yet. That happens later (Step 9-10
in PROJECT.md) once you're happy with how it looks.

## What we just built, in plain terms

- A real website with your name, bio, work experience (Konica Minolta + UNH
  Sports Analytics Lab), your 4 standout projects, your skills, and buttons to
  download your resume or open your LinkedIn.
- A dark, bold visual style with a purple-to-blue gradient accent, and smooth
  animations as you scroll.
- It looks correct on both a laptop screen and a phone screen.
- A chat button that will eventually let recruiters ask questions about you
  (not turned on yet — that's fine, we're focusing on the visual site first).

All your info (bio, jobs, projects, skills) lives in plain, easy-to-read files in
the `content/` folder — you don't need to touch any code to change what's on the
site. Just tell me what to change and I'll update it, or you can edit those files
yourself since they're just simple text.

## The tools we're using, and what each one does

| Tool | What it actually is |
|---|---|
| **Next.js** | The framework the whole website is built with — handles turning your content into actual web pages. |
| **React** | The underlying tech Next.js is built on — it's how the page is broken into reusable pieces (a nav bar piece, a project card piece, etc.). |
| **TypeScript** | A stricter version of JavaScript (the language of the web) that catches typos and mistakes before they become bugs. |
| **Tailwind CSS** | How the site gets styled (colors, spacing, layout) — a shorthand way of writing design without a separate stylesheet for everything. |
| **Framer Motion** | The animation library — powers the fade-ins and scroll effects. |
| **Node.js** | The engine that runs all of this on your computer. Wasn't installed before — I installed it for you. |
| **Git** | Version control — basically a save/undo history for the whole project, stored only on your computer for now. Also wasn't installed — I installed it too. |
| **Claude Haiku 4.5** | The AI model that will power the chatbot once we turn it on — cheap and fast, good fit for answering simple questions about you. |
| **Vercel** *(not set up yet)* | The hosting service we'll use later to put the site on the actual internet with a real domain name. |

## Your next steps

1. **Look at the site** at http://localhost:3000 and get a feel for it.
2. **Tell me what to change** — colors, wording, layout, sections you want
   added or removed, anything. This is the easy part to iterate on now.
3. Whenever you're ready (no rush): send a headshot photo, decide on a domain
   name, and pick which email you want public — all listed in `PROJECT.md`
   under "Open Items."
4. Chatbot + putting the site on the real internet come later, once you're
   happy with how it looks.

## Where things live

- `PROJECT.md` — the full detailed project log/plan (read this if you want
  the deeper version of any of the above)
- `content/` — all your bio/experience/project/skills text, in plain files
- `src/components/` — the actual page pieces (only touch if you're
  comfortable with code — otherwise just ask me)
