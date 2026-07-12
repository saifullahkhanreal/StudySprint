<div align="center">

# StudySprint

**A focused exam-planning app for students.**

Turn subjects, exam dates, confidence levels, weak topics, and available study hours into a clear, prioritized revision plan.

**Live:** https://study-sprint-plum.vercel.app/

[Live App](https://study-sprint-plum.vercel.app/) · [Getting Started](#getting-started) · [Demo](#demo) · [How It Works](#how-it-works) · [Documentation](#documentation)

</div>

---

## Introduction

Students often know their exams are coming — but they don't know what to study first, or how to distribute their time across competing subjects. StudySprint solves this with a transparent, deterministic planning engine.

Enter your subjects, exam dates, confidence, weak topics, and daily study hours. StudySprint ranks your subjects by urgency and need, then builds a balanced weekly schedule you can act on today.

The product is intentionally focused: three screens, deterministic logic, no backend, no clutter. Built to feel complete rather than oversized.

---

## Features

- **Smart prioritization** — subjects ranked by exam urgency, confidence, and weak-topic coverage.
- **Today's tasks** — a clear, immediate starting point each day.
- **Weekly schedule** — balanced session blocks distributed across seven days.
- **Subject breakdown** — per-subject exam dates, confidence, focus areas, and allocated time.
- **Copy & export** — take your plan anywhere as plain text.
- **Private by design** — your plan is stored only in your browser. No account, no server, no tracking.

---

## How It Works

StudySprint uses a transparent, deterministic scheduling engine that runs entirely in the browser.

### Priority scoring

Each subject receives a priority score from three weighted signals:

| Signal | Rationale |
| --- | --- |
| **Urgency** | Closer exam dates rank higher. |
| **Confidence** | Lower confidence ranks higher. |
| **Weak topics** | More uncovered topics rank higher. |

### Schedule generation

1. Every subject is scored and ranked.
2. Weekly study time (`daily study hours × 7`) is distributed across subjects according to priority weight.
3. A seven-day schedule is built, allocating each day's hours to the highest-priority subjects first.
4. Weak topics rotate through sessions, ensuring every gap receives attention across the week.

The result is a realistic, actionable plan — never an overloaded one.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Data | Local JSON + browser localStorage |
| Build | Standalone Next.js production build |

---

## Getting Started

### Prerequisites

- **Node.js** 18.18 or newer
- **npm** 9 or newer

### Installation

```bash
git clone <repository-url>
cd StudySprint
npm install
```

### Development

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

---

## Live Deployment

StudySprint is deployed and live on Vercel:

**https://study-sprint-plum.vercel.app/**

No setup required — open the link to start using the app immediately.

---

## Demo

StudySprint ships with sample data so you can see a complete plan without entering anything.

- Online: open [https://study-sprint-plum.vercel.app/planner?demo=1](https://study-sprint-plum.vercel.app/planner?demo=1), or
- Locally: open [http://localhost:3000/planner?demo=1](http://localhost:3000/planner?demo=1), or
- Click **Try the demo plan** on the landing page.

Four sample subjects will load automatically — click **Generate study plan** to view the dashboard.

---

## Docker

Build and run a production container:

```bash
docker build -t studysprint .
docker run -p 3000:3000 studysprint
```

The container runs as a non-root user and serves the application on port `3000`.

---

## Documentation

### Project Structure

```
StudySprint/
├── app/
│   ├── layout.tsx              # Root layout, fonts, global styles
│   ├── globals.css             # Tailwind layers and base styles
│   ├── page.tsx                # Landing page
│   ├── planner/page.tsx        # Planner form
│   └── plan/page.tsx           # Study plan dashboard
├── components/
│   ├── ui/                     # Button, Card, Badge, Input, Logo
│   ├── landing/                # Nav, Hero, FeatureCards, Footer
│   ├── planner/                # PlannerClient, ConfidenceSelector,
│   │                           #   WeakTopicInput, SubjectList
│   └── dashboard/              # DashboardClient, SummaryHeader,
│                               #   TodaysTasks, PriorityList,
│                               #   WeeklySchedule, SubjectCards, ExportBar
├── lib/
│   ├── types.ts                # Shared TypeScript types
│   ├── utils.ts                # Date, formatting, and color helpers
│   ├── scheduler.ts            # Deterministic planning engine
│   ├── storage.ts              # localStorage persistence
│   └── export.ts               # Plain-text export and download
├── data/
│   └── sample.json             # Demo subjects and config
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.mjs
├── Dockerfile
├── LICENSE
└── README.md
```

### Screens

| Screen | Route | Purpose |
| --- | --- | --- |
| Landing | `/` | Communicate the value proposition and route to the planner. |
| Planner | `/planner` | Capture subjects, exam dates, confidence, weak topics, and study hours. |
| Dashboard | `/plan` | Display the generated plan with priorities, tasks, and schedule. |

### User Flow

1. Land on the homepage.
2. Choose **Try the demo plan** or **Start planning**.
3. Enter subjects, exam dates, confidence levels, weak topics, and daily study hours.
4. Click **Generate study plan**.
5. Review the dashboard — today's tasks, priority ranking, weekly schedule, and subject cards.
6. Copy or export the plan.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create an optimized production build. |
| `npm start` | Start the production server. |
| `npm run lint` | Run Next.js linting. |

---

## Data & Privacy

StudySprint stores your plan only in your browser's `localStorage`. There is no account, no server-side database, and no data ever leaves your device. Clearing your browser storage resets the app completely.

---

## Contributing

StudySprint is a focused, single-purpose application. Contributions that align with the project's scope — polish, accessibility, scheduling accuracy, and developer experience — are welcome.

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m "Add your feature"`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a pull request.

---

## License

Released under the [MIT License](./LICENSE).

---

<div align="center">

Built for students who plan ahead.

</div>
