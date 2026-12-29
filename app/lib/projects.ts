export type Project = {
  slug: string;
  label: string;
  href: string;
  src?: string;
  color: string;
  type: "personal" | "client";
  role: string;
  period?: string;
  description: string;
  highlights: string[];
  tech: string[];
  // Optional extras for a fuller case study.
  repo?: string;
  // Extra live sites, for an entry that covers more than one product.
  moreLinks?: { label: string; href: string }[];
  writeup?: string;
  video?: string;
  gallery?: { src: string; alt: string; caption: string }[];
  decisions?: { title: string; body: string }[];
};

export const personalProjects: Project[] = [
  {
    slug: "compound",
    label: "Compound",
    href: "https://compound-nine-chi.vercel.app/",
    src: "compound.jpg",
    color: "#FFFFFF",
    type: "personal",
    role: "Solo developer: design, build, testing, deployment",
    period: "October 2026 – present",
    description:
      "Web app for getting 1% better every day: habits with streaks, a one-line note on each day done, and rest days for when you're ill or away, AI learning tracks with code you can run in the browser, goals that adjust when you fall behind, to-dos that can repeat or be snoozed, contacts, Google Calendar and money, all on one Today page, plus a weekly, monthly and yearly review and a year of habits that add it up, and Ctrl+K search across all of it. It installs to a phone's home screen, opens Today even without a connection, and sends a reminder when something is left for the day. On the live site, Try the demo opens a sample account with no sign-in needed.",
    highlights: [
      "Built AI features on the Claude API, server-side only and personalised from a short profile: every response must pass a schema, generated content is cached, calls count toward a daily limit, and a demo mode runs the whole app without an API key.",
      "Designed a goal engine of pure functions that works out on track, behind or at risk and moves the remaining dates when you slip, alongside read-only Google Calendar sync with encrypted tokens and budgets stored in integer cents.",
      "Measured the AI, not just validated it: evals score real lessons for exercise order, sound answers and diagrams, and run each code example in a locked-down Node sandbox to check it prints what the lesson says. A second set checks the grader of written answers is fair and can't be talked into marking a wrong answer correct.",
      "Let learners run Python, SQL, JavaScript and TypeScript in the browser without loosening the site's security policy: each language runs in a Web Worker under a policy of its own, with no network for JavaScript and SQL and a single folder for Python, and is stopped after three seconds.",
      "Turned wrong answers into review: mistakes are worked out from saved answers, never stored; Practice this has the AI write one fresh exercise on the same idea, and a fixed mistake comes back a week later to check it stuck.",
      "Built a weekly, monthly and yearly review across the whole app from pure, tested functions instead of the AI: the days you showed up, numbers compared with the same days of the week, month or year before, what got done, and for the month, each habit's calendar, how far each goal got, how much of the income was saved and spending against each budget, all in the user's timezone. The year sums it up month by month, with your best month, each habit's share of due days and what got done as counts. Progress adds the whole year: a square per day for 12 months, shaded by how much of the day's habits got done, for all habits or one, and a few sentences about your patterns, such as your best and worst weekday, each shown only once there's enough data to be fair. Share your year, month and week turn a review into a picture drawn on the server, with counts only, never money or names, so it's safe to post.",
      "Made it an installable app with push reminders, without email or a paid scheduler: devices are only accepted from real browser push services, a free scheduler calls a secret-protected endpoint every hour (cron-job.org, after GitHub Actions' schedule proved to run only every few hours; it stays as a backup), and each user's day is claimed in the database first, so nobody is reminded twice. A stopped scheduler fails silently, so the app notes each hourly call and the backup run fails, emailing me, when none came in two hours; it caught a misconfigured header on its first day. When one habit is left, the notification's Mark done button ticks it without opening the app, and Undo takes it back; when only to-dos are left, Snooze to tomorrow moves them, and Undo puts each back on its own date; the Notes page's Due view and Today's Notes card have the same button, built on the same code, and so do follow-ups. On Sundays it looks back on the week instead, and on the 1st on last month. Settings shows today's reminder as it would arrive, built by the same code that sends it, so the demo can show reminders too and Send a test delivers exactly that. They can be paused until a day you pick, stored as the day they start again and checked by the same rule that decides a reminder is due, so they come back on their own. Offline, Today opens from a copy kept on the device, deleted when you sign out. The app also follows the device's light or dark setting.",
      "Measured before optimising, with Lighthouse on a phone profile and the bundle graph: nothing that streams in can push a page down any more, error tracking loads once the page is up, and the validation library stays out of pages that only needed a few maximum lengths, about a quarter less JavaScript up front. On the live site, blocking time while loading roughly halved and the phone score rose from 77–82 to 81–87.",
      "Shipped in small commits with 1,056 unit tests and 93 end-to-end flows on desktop and phone, including an accessibility scan of every page against WCAG 2.1 AA, in light and dark mode. CI runs on every push, and every migration runs on production before the code that needs it.",
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Kysely", "Auth.js", "Claude API", "Pyodide", "Tailwind", "Vitest", "Playwright"],
    repo: "https://github.com/DanielZyrick/Compound",
    writeup: "https://github.com/DanielZyrick/Compound/blob/main/docs/WRITEUP.md",
    gallery: [
      {
        src: "compound/lesson.jpg",
        alt: "A lesson on map and filter: a code example with its expected output, and a diagram comparing the two methods",
        caption: "An AI-written lesson: coloured code with its real output, and a diagram the app draws from the AI's labels.",
      },
      {
        src: "compound/run.jpg",
        alt: "A Python example after pressing Run: it printed 16, and a tick says it matches the expected output",
        caption: "Python running in the browser, checked against the output the lesson promised.",
      },
      {
        src: "compound/review.jpg",
        alt: "Week in review: a sentence about the week, a dot for each day showed up, four numbers compared with last week, and each habit's week",
        caption: "Week in review: the whole app's week in one page, compared with the same days of last week.",
      },
      {
        src: "compound/month.jpg",
        alt: "Month in review: each habit's month as a small calendar with its notes, and two goals with how far each got that month, one finished on November 24",
        caption: "Month in review: each habit's month, and how far each goal got, from where it stood on the 1st.",
      },
      {
        src: "compound/review-year.jpg",
        alt: "Year in review: a sentence about the year so far, four numbers for the year, and a bar for each month's days showed up, with October named the best month",
        caption: "Year in review: the year so far, month by month, summed up by code rather than the AI.",
      },
      {
        src: "compound/share.jpg",
        alt: "Three share pictures side by side: 2026 with a bar for each month, November 2026 as a calendar of days showed up, and the week of Dec 7 to 13 as seven days, five filled green",
        caption: "Share your year, month and week: a picture drawn on the server, with counts only, never money or names.",
      },
      {
        src: "compound/year.jpg",
        alt: "Your year on the Progress page: a square for each day of the last 12 months, shaded by how much got done, and four sentences about patterns in the last 12 weeks",
        caption: "A year of habits at a glance, and patterns the code finds in the last 12 weeks, each shown only once there's enough data to be fair.",
      },
      {
        src: "compound/learn.jpg",
        alt: "The Learn page with a track in progress and three recommended tracks",
        caption: "Recommended tracks, each with a reason, based on what you do and want to learn.",
      },
      {
        src: "compound/goal.jpg",
        alt: "A goal page with its status, adjusted dates and savings",
        caption: "A goal that's slipping: the remaining dates move to fit, using buffer days.",
      },
      {
        src: "compound/contact.jpg",
        alt: "A contact page with a follow-up date, notes and touchpoints",
        caption: "Contacts for networking, with touchpoints and follow-ups that show on Today.",
      },
      {
        src: "compound/notes.jpg",
        alt: "The Notes page: a board of coloured sticky notes, one pinned, a to-do due today with its Snooze button, and one that repeats every week",
        caption: "Sticky notes and to-dos that can repeat every day, week or month, or be snoozed to tomorrow.",
      },
      {
        src: "compound/schedule.jpg",
        alt: "The Schedule page showing the next seven days of calendar events",
        caption: "The week ahead from Google Calendar, read-only and never stored.",
      },
      {
        src: "compound/money.jpg",
        alt: "The Money page with a budget summary and spending by category",
        caption: "Monthly budgets per category, with what's left and whether you're on pace. Any month or year downloads as CSV.",
      },
      {
        src: "compound/today-dark.jpg",
        alt: "The Today dashboard in dark mode: warm near-black paper, light text and a brighter green",
        caption: "Dark mode follows the device setting, and every page passes the accessibility scan in both themes.",
      },
      {
        src: "compound/reminder.jpg",
        alt: "Settings in the demo: Reminders, with today's reminder drawn like a notification: 3 habits left, 1 follow-up and 1 to-do due today, naming each one",
        caption: "Today's reminder as it would arrive, built by the code that sends it, so even the demo can show reminders.",
      },
    ],
    decisions: [
      {
        title: "AI output is untrusted input",
        body: "Every Claude call runs on the server. Each response must be JSON that passes a schema, or it's retried once and then shown as a clear error. Generated lessons are cached so they're never paid for twice, every call counts toward a daily limit, and model names come from environment variables.",
      },
      {
        title: "Evals for the AI, with a sandbox",
        body: "A schema proves a lesson's shape, not that it's right. An eval script asks the real AI for eight lessons and checks them, including running each JavaScript example in a separate Node process with no files, network or secrets, to confirm it prints what the lesson claims. Its first failures were my own checks being too strict.",
      },
      {
        title: "Running code without loosening the security policy",
        body: "Running code someone typed means building code from text, which the site's Content Security Policy forbids. A Web Worker follows the policy sent with its own script, not the page's, so each language gets a worker with a policy of its own, and the page's policy didn't change at all. A worker can't see the page, its cookies or the session.",
      },
      {
        title: "Reminders without email or a paid scheduler",
        body: "Email needed a domain and a mail service, so reminders are web push notifications to the installed app. The server sends to an address the browser gives it, so it only accepts the real push services; anything else would let someone point the server at any address. Vercel's free plan schedules once a day, so GitHub Actions calls the app every hour, and a reminder still goes out up to three hours late if a run is delayed.",
      },
      {
        title: "Rest days that keep streaks honest",
        body: "A day in bed with a fever shouldn't wipe out a 40-day streak, but unlimited skips would make streaks meaningless. A habit gets two rest days a month, kept in their own table rather than as a kind of check-in, so a rest can never count as done. Streaks skip them like a day the habit isn't scheduled, and the monthly limit is checked with the habit's row locked, so two quick taps can't take a third.",
      },
      {
        title: "A live demo that can't cost anything",
        body: "Try the demo creates a brand-new account per click with twelve weeks of sample data in the visitor's timezone, down to a finished goal, a finished track and mistakes at each stage of review, so no one sees another visitor's changes and the button can't sign anyone in as someone else. Demo accounts never call the AI or Google, are deleted after 24 hours, and are capped at 50 an hour.",
      },
      {
        title: "Goal schedules are pure functions",
        body: "Status, adjusted dates and buffer use are worked out from the plan and the steps you've ticked, never stored, so they can't drift out of sync. A unit test caught a real flaw: pace came from the current deadline, so extending it didn't help. Measuring against the original plan fixed it.",
      },
      {
        title: "A calendar without storing anyone's calendar",
        body: "Google Calendar connects read-only through OAuth and plain fetch. A single-use state cookie protects the flow, tokens are encrypted with AES-256-GCM, and events are fetched when you look, so the database never holds anyone's events.",
      },
      {
        title: "Migrations before code",
        body: "Development runs on a separate database. The migration runner prints which host it's about to touch, end-to-end tests refuse to run against production, and every migration reaches production before the code that needs it.",
      },
    ],
  },
  {
    slug: "locomote",
    label: "Locomote",
    href: "https://locomote.vercel.app/",
    src: "locomote.jpg",
    color: "#111111",
    type: "personal",
    role: "Solo developer",
    description:
      "Web app that streamlines booking bus tickets for travelers.",
    highlights: [
      "Built the full booking flow (seat selection, trip search, and reservation) as a solo project.",
      "Used Prisma + MongoDB for data modeling and NextAuth.js for authentication.",
      "Styled with Tailwind CSS and React Query for data fetching and cache management.",
    ],
    tech: ["Next.js", "Tailwind", "React Query", "Prisma", "MongoDB", "NextAuth.js"],
    repo: "https://github.com/DanielZyrick/Locomote",
  },
  {
    slug: "inked2600",
    label: "Inked2600",
    href: "https://inked2600.vercel.app/",
    src: "inked2600.jpg",
    color: "#FFFFFF",
    type: "personal",
    role: "Solo developer",
    description:
      "Modern static site showcasing the artistry and services of a tattoo studio.",
    highlights: [
      "Designed and built a static marketing site to showcase a tattoo studio's work and services.",
      "Used GSAP for scroll-based and interaction animations.",
      "Built with Vite and Sass for a fast, lightweight static build.",
    ],
    tech: ["React", "Vite", "Sass", "TypeScript", "GSAP"],
    repo: "https://github.com/DanielZyrick/Inked2600",
  },
];

export const clientProjects: Project[] = [
  {
    slug: "highestprice",
    label: "HighestPrice",
    href: "https://highestprice.com/",
    src: "highestprice.jpg",
    color: "#FFFFFF",
    type: "client",
    role: "Frontend lead, backend co-developer",
    period: "May 2024 – September 2026",
    description:
      "Real estate platform built with a 4-person remote team for a US client (DBM Grow).",
    highlights: [
      "Built the full frontend and co-developed the backend.",
      "Executed a legacy v1 to v2 architecture migration to improve scalability and performance.",
    ],
    tech: ["Next.js", "TypeScript", "Express", "Kysely", "MySQL"],
  },
  {
    slug: "cash-offers",
    label: "Cash Offers",
    href: "https://app.cashoffers.pro/",
    src: "cash-offers.jpg",
    color: "#111111",
    type: "client",
    role: "Full-stack developer: feature development, bug fixes, legacy migration",
    period: "May 2024 – September 2026",
    description:
      "Real estate offer-orchestration platform built with a 4-person remote team for a US client (DBM Grow), white-labeled across several real estate brands. The most substantial of the platforms I worked on: 1,500+ commits spanning a legacy PHP backend, a modern TypeScript/Express rewrite, and the Next.js agent dashboard.",
    highlights: [
      "Migrated the dashboard's data-fetching from server-rendered PHP endpoints to a modern client-side/static-first Next.js architecture, page by page across properties, teams, users, buy boxes, billing, and offers, without a big-bang rewrite.",
      "Built an agent commission calculator from scratch: configurable commission templates, retroactive fee recalculation, and a reconciliation system to audit and backfill historically miscalculated commissions.",
      "Shipped a compensation calculator, billing-visibility controls for corporate-paid accounts, and mobile layout fixes across the dashboard.",
      "Fixed production incidents including non-idempotent webhook handling and broken subscription lookups.",
    ],
    tech: ["Next.js", "TypeScript", "Express", "Kysely", "MySQL"],
    decisions: [
      {
        title: "Migrating rendering strategy without breaking production",
        body: "The dashboard's PHP-era endpoints were converted to client-side/static Next.js data-fetching one page at a time (properties, then teams, then users, then billing) instead of a single rewrite. Each page shipped and was verified independently, so a regression was isolated to one page instead of the whole dashboard.",
      },
      {
        title: "Commission data integrity over cleverness",
        body: "Commission calculations touch real money, so the fee-tagging logic had to be auditable, not just correct. Built a reconciliation system that could fall back to raw tagged fees when a commission snapshot was missing, backfill historical records, and dry-run a recompute before applying it, so a bug in the calculator could be caught and fixed retroactively instead of silently mispaying agents.",
      },
      {
        title: "Legacy PHP and modern TypeScript, side by side",
        body: "Rather than block feature work on a full backend rewrite, the legacy PHP API (api-v1) stayed live for endpoints not yet migrated while new work landed on a TypeScript/Express/Kysely backend (api-v2), tracked endpoint-by-endpoint against a migration list until v1 could be fully deprecated.",
      },
    ],
  },
  {
    slug: "homeuptick",
    label: "HomeUptick",
    href: "https://www.homeuptick.com/",
    src: "homeuptick.jpg",
    color: "#111111",
    type: "client",
    role: "Feature development & bug fixes",
    period: "May 2024 – September 2026",
    description:
      "Lead-capture and client-digest platform for real estate agents, built with a 4-person remote team for a US client (DBM Grow), a separate product line from Cash Offers, with its own Next.js/Supabase stack.",
    highlights: [
      "Shipped features and fixed production bugs in sprint-based development.",
      "Wrote tests, handled QA, and troubleshot environment issues.",
    ],
    tech: ["Next.js", "Supabase", "PostgreSQL", "Stripe", "React Query"],
  },
];

export const allProjects: Project[] = [...personalProjects, ...clientProjects];

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
