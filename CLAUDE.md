@AGENTS.md

# alexscavone.com — personal site with an AI chatbot

Alex Scavone's portfolio site. A recruiter-facing one-pager plus a chatbot that
answers questions about his background. Next.js 16 (App Router) + TypeScript +
Tailwind v4 + Framer Motion, deployed on Vercel.

**Live:** https://alexscavone.com · **Repo:** github.com/ascavone64/personal-website

`docs/PROJECT.md` is the full history and decision log. Read it before making
architectural changes; it records what was already tried and why.

## Commands

```
npm run dev      # local at :3000
npm run build    # production build — run before pushing anything non-trivial
npm run lint     # eslint
npx tsc --noEmit # type-check
```

Pushing to `main` deploys to production automatically. There is no separate
publish step.

## Content lives in `content/`, not in components

This is the central design decision. Alex edits plain JSON and Markdown; he
should never have to touch a component to change what the site says.

| File | Drives |
|---|---|
| `profile.json` | name, tagline, About paragraphs, quick facts, links |
| `experience.json` | the Experience section |
| `projects.json` | the Work section (`featured: true` = the large tinted card) |
| `skills.json` | the Skills section |
| `about-me.md` | **everything the chatbot knows** |

When asked to change site copy, edit these. Only touch `src/components/` for
layout or behaviour changes.

## Chatbot

`src/app/api/chat/route.ts` — Claude Haiku 4.5, streaming, system prompt built
from `content/about-me.md`.

Four things here are non-obvious and cost real time to rediscover:

1. **`outputFileTracingIncludes` in `next.config.ts` is load-bearing.** The
   route reads `content/about-me.md` from disk at request time via a path built
   at runtime, which Next cannot trace. Without that config the file is missing
   from the deployed function and the chatbot 500s *in production only* — it
   works fine locally. Don't remove it.

2. **Prompt caching is deliberately OFF.** Haiku 4.5 only caches a prefix of
   4096+ tokens; this system prompt is ~3.5K. Padding the document to qualify
   would cost more than it saves at this traffic level, and Sonnet 5 (which
   would cache) only wins if visitors ask 4+ questions per visit — single
   question visits dominate. Measured cost is ~$0.004/question. See the comment
   in `route.ts` before revisiting.

3. **Answer-length rules are enforced in two places** — the system prompt in
   `route.ts`, and a "Rules for answering" section at the *end* of
   `about-me.md`. The trailing one matters more: it is the last thing the model
   reads before generating, and strengthening it moved answer length far more
   than editing the system prompt did. Keep them consistent.

4. **Rate limiting is production-only** (`src/lib/rateLimit.ts`). Local
   requests carry no `x-forwarded-for`, so browser and test traffic would all
   share one bucket and 30 requests would lock the chatbot out for an hour. To
   test limiting behaviour locally, send an explicit `x-forwarded-for` header.

`ANTHROPIC_API_KEY` is set in `.env.local` (gitignored) and in Vercel. The repo
is public; never introduce a `NEXT_PUBLIC_` prefix on anything secret, since
that prefix ships the value to the browser by design.

## Facts that go stale

- `about-me.md` states Alex is a **senior in the 2026-27 academic year**. This
  needs updating after May 2027 or the chatbot will keep saying it.
- The site uses his **school email** (`as2446@usnh.edu`), which will be
  deactivated after graduation.
- `public/resume.pdf` is the **web version with no phone number**. He keeps a
  separate version with it for direct applications — don't swap that one in.

## House style

- Copy is plain and specific. No buzzwords, no marketing voice, short
  paragraphs. This applies to site copy, chatbot answers, and resume text.
- The design is deliberately light and calm: warm off-white, one navy brand
  colour, no gradients, real photography over abstract graphics, left-aligned
  asymmetric layouts. A dark/gradient first pass was rejected.
- Verify UI changes by actually loading the page, not just by building. The
  project has Playwright available for screenshots.
