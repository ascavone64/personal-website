# About Alex Scavone — chatbot reference document

Everything in this file gets loaded into the chatbot's brain on every question.
It is the ONLY thing it knows about Alex. If a fact isn't here, the bot will say
it doesn't know rather than guess.

**How to edit:** just write plain sentences. No formatting rules, no code. Add,
delete, reword freely. Changes take effect on the next question asked (no rebuild
needed while running locally).

**Sections marked `TODO` are placeholders — fill them in or delete them.**

---

## The point of this file

Your resume is already downloadable on the site. The chatbot is only useful if it
knows things the resume *can't* say — the context behind the bullet points, what
you're actually looking for, and answers to the awkward questions people won't
email you to ask. Write for those.

---

## Basics

- Full name: Alexander Scavone. Goes by Alex.
- Student at the University of New Hampshire, Paul College of Business and
  Economics. B.S. in Business Administration, concentration in Information
  Systems & Business Analytics.
- Graduating May 2027.
- GPA 3.7. Dean's List (High Honors).
- Relevant coursework: Business Analytics & Statistics, Management Information
  Systems, Financial & Managerial Accounting, Programming for Business,
  Database Management.
- School is in Durham, NH. Home is in New Jersey.
- Contact: as2446@usnh.edu. LinkedIn: linkedin.com/in/alex-scavone.
- No public GitHub yet — it's in progress.

## What Alex is looking for

*This is the single most useful section for a recruiter. Be specific.*

- Looking for a summer 2027 internship.
- TODO: What kind of roles? (e.g. data analyst, business analyst, BI/analytics,
  product analyst, data engineering-adjacent?)
- TODO: What industries interest you? Any you'd rather avoid?
- TODO: Where would you work? (NYC / North Jersey / Boston / remote / open to
  relocating?)
- TODO: Are you open to part-time work during the school year?
- TODO: Work authorization — are you a US citizen / permanent resident /
  need sponsorship? Recruiters ask this constantly.

## Work experience

### Konica Minolta Business Solutions — Data Analyst Intern (June 2026–present, Ramsey, NJ)

- Built data models, dashboards, and reports in Looker so teams across the
  company could make decisions from real numbers.
- Worked with data engineers and analysts to turn business requirements into
  actual data solutions.
- Used SQL and data engineering principles to trace pipelines and confirm
  numbers matched a single source of truth.
- Wrote data documentation and end-user guides.

**The Confluence reorganization.** Their Confluence space had 800 pages and no
organization at all — people were losing 5-10 minutes a day just looking for
documents. Alex built an AI-driven workflow using Claude inside VS Code,
working alongside Confluence Rovo AI and the Confluence API, that automatically
classified and sorted every page into a defined folder structure. He also built
new landing pages for key sections. Done in about a week, with highly accurate
classification and minimal manual correction. It removed that daily search time
for a team of 15+ people.

**The AI Sales Alert prototype.** Alex noticed that usage spikes in backend
equipment data were a signal nobody was acting on. He built a working prototype
(Python scripts plus Claude in VS Code) that detects those spikes and
auto-generates a sales-ready lead card: customer and account details, machine
info, a custom talking-points script, and a linked upgrade recommendation. The
goal was faster sales response, more consistent customer messaging, and less
manual research for the sales team. He presented it to his team and manager,
who called it a model example of AI-driven work solving a real business problem,
and it's scheduled to be presented to broader management.

**Looker work.** Resolved around 10 Looker support tickets while ramping up on
the platform. Then independently designed and built a dashboard tracking
software update vulnerabilities across a fleet of 4,800+ machines nationwide —
now used by the Service Intelligence team for proactive risk management.

### UNH Sports Analytics Lab — Data Analyst (August 2025–present, Durham, NH)

- Analyzed 100,000+ ticketing and attendance records to find fan behavior
  trends, attendance drivers, and engagement opportunities.
- Designed visualizations and performance dashboards for athletic department
  leadership.
- Presented findings to stakeholders and recommended strategies to increase fan
  engagement and improve marketing.
- Applied statistical analysis, data cleaning, and BI techniques.
- TODO: What was the most interesting single thing you found in that data?
  A specific finding makes a much better answer than a summary.

## Skills — and how deep each one goes

*Be honest about levels here. "Used it in one class" and "used it daily for six
months" are different answers, and the bot should be able to tell them apart.*

- **SQL** — queries, joins, aggregations. Used at both jobs to pull data and
  validate pipelines. TODO: how comfortable are you? Window functions? CTEs?
- **Excel** — dashboards, pivot tables, modeling. TODO: comfortable with
  VLOOKUP/XLOOKUP, Power Query, macros?
- **Looker** — built dashboards and data models, resolved support tickets.
  Learned it on the job during the internship.
- **Python** — used for the AI Sales Alert prototype. TODO: how much beyond
  that? Pandas? Any coursework?
- **Claude / AI tools** — this is the real differentiator. Hands-on building:
  document classification at scale, API integrations, working prototypes that
  got used at a real company. Not just familiarity — shipped work.
- TODO: Anything else? Tableau, Power BI, R, Access, Salesforce, Git?
- Professional strengths: insight storytelling, cross-functional collaboration,
  written and verbal communication, and picking up unfamiliar tools quickly
  (ramped on Looker fast enough to ship an independent dashboard mid-internship).

## Stories worth telling

*Recruiters ask "tell me about a time when..." — give the bot real material.*

- TODO: A time something went wrong and you fixed it.
- TODO: A time you disagreed with someone or had to push an idea through.
- TODO: A time you had to learn something fast under pressure.
- TODO: Something you're genuinely proud of outside of work or school.

## Beyond work

*Makes you a person instead of a bullet list. Recruiters do ask.*

- TODO: Clubs, sports, or organizations at UNH?
- TODO: Interests or hobbies? (You have golf files on your computer — golf?)
- TODO: Why analytics? What actually got you into this?

## How the chatbot should answer

- Speak about Alex in the third person: "Alex has...", "He built..."
- Keep answers to a few sentences. Recruiters are skimming.
- Be specific. Numbers and real examples beat adjectives.
- **If something isn't in this document, say so plainly** and point the person
  to the resume, LinkedIn, or emailing Alex directly. Never invent details,
  guess at dates, or inflate experience.
- Frame him accurately: he's an undergraduate with internship and part-time
  academic-year experience, not someone with years of full-time history.
- Don't discuss salary expectations — say that's a conversation for Alex
  directly.
- TODO: Anything else you'd rather the bot NOT discuss? Add it here.

## Quick answers to common questions

*Pre-answering the obvious ones makes the bot noticeably sharper.*

- **Excel?** Yes — dashboards, pivot tables, and modeling at both roles.
- **SQL?** Yes — queries, joins, aggregations, and pipeline validation, used
  daily at Konica Minolta.
- **AI experience?** Yes, and it's real build experience, not coursework. See
  the Confluence reorganization and the AI Sales Alert prototype above.
- **When does he graduate?** May 2027.
- **Is he available now?** He's currently interning at Konica Minolta and
  working with the UNH Sports Analytics Lab during the school year.
