# alexscavone.com

My personal site, with a chatbot that answers recruiters' questions about my background.

**Live:** [alexscavone.com](https://alexscavone.com)

![Homepage](docs/screenshots/homepage.png)

## What it does

A one-page portfolio for recruiters and hiring managers: about, experience, projects, skills, and a resume download.

The main feature is the **"Ask me anything" chatbot**. Instead of reading the whole page, a visitor can ask things like *"Does Alex have Excel experience?"* or *"What has he built with AI?"* and get a short answer pulled from a document I wrote about myself.

![Ask me anything panel](docs/screenshots/ask-panel.png)

## How the chatbot works

1. The visitor's question goes to a server-side API route (`src/app/api/chat/route.ts`). The API key never reaches the browser.
2. The route reads `content/about-me.md`, a plain-English document with everything the bot is allowed to know about me, and puts it in the system prompt.
3. **Claude Haiku 4.5** answers from that document only and streams the reply back word by word.

**Single document instead of RAG.** The whole fact sheet fits in one prompt (about 3,500 tokens), so a vector database would add complexity without improving answers. To update what the bot knows, I edit one Markdown file.

**Guardrails:**
- Answers come only from the document. If something isn't covered, the bot says so instead of guessing.
- It declines off-topic requests and prompt-injection attempts, and won't discuss salary.
- Answers are capped at about 60 words, since recruiters skim.
- Abuse limits: 30 questions per hour per IP, a 1,000-character limit per message, the last 16 messages of history, and a hard cap on output tokens.

**Cost.** I measured about **$0.004 per question**, so normal traffic runs well under $1 a month. Prompt caching is deliberately off: Haiku only caches prompts over 4,096 tokens, and padding the document to qualify would cost more than it saves at this traffic level.

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** for styling and **Framer Motion** for scroll and hover animations
- **Anthropic SDK** with Claude Haiku 4.5 for the chatbot
- **Vercel** for hosting. Every push to `main` deploys to production.
- Built with **Claude Code**

## How content is organized

Site text lives in `content/`, separate from the components, so updating the site never means touching React code.

| File | What it controls |
|---|---|
| `content/profile.json` | Name, tagline, About section, quick facts, links |
| `content/experience.json` | Work experience |
| `content/projects.json` | Projects section |
| `content/skills.json` | Skills section |
| `content/about-me.md` | Everything the chatbot knows |

## Things that weren't obvious

- **The chatbot worked locally but broke in production.** The API route reads `about-me.md` from disk using a path built at runtime, which Next.js can't detect when bundling. Without `outputFileTracingIncludes` in `next.config.ts`, the file was missing from the deployed function.
- **Where instructions sit in the prompt matters.** Answer-length rules appear in the system prompt and again at the end of `about-me.md`. The copy at the end had much more effect, because it's the last thing the model reads before answering.
- **Rate limiting only runs in production.** Local requests have no `x-forwarded-for` header, so all local testing shared one bucket and locked itself out after 30 requests.
- **Design.** The first version was dark with purple and cyan gradients and looked like a generic AI template. I rebuilt it with a light background, a single navy accent color, a real photo, and plain, short copy.

[`docs/PROJECT.md`](docs/PROJECT.md) has the full build log and decision history.

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

The site runs without an API key. Only the chatbot needs one.
