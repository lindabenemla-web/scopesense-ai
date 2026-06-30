# ScopeSense AI

**AI-powered client brief analyzer for freelancers and service providers.**

## What it does

ScopeSense AI helps freelancers understand unclear client messages faster. Paste a messy client brief and get an instant breakdown:

- What the client actually wants
- Brief clarity score (0–100)
- What information is missing
- Suggested follow-up questions
- Red flags and risk level
- Estimated effort
- A ready-to-send reply draft
- A simple project plan
- The single most important next step

## Why I built it

Every freelancer has received a message like *"can you help with our website? we'd need it quite quickly and the budget isn't set yet."* Parsing those takes time and mental energy. ScopeSense AI handles the analysis so you can focus on the work.

## How it works

1. User pastes a client message and fills in context (service type, deadline, budget, tone)
2. The app calls the Claude API (or uses a built-in demo fallback if no key is set)
3. Claude returns a structured JSON analysis
4. The UI renders it as a polished dashboard with cards, risk indicators, and a copy-ready reply draft

## Tools used

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Claude API** (`claude-opus-4-8`) — AI analysis
- **Vercel** — deployment target

## Run locally

```bash
git clone <your-repo>
cd scopesense-ai
npm install

# Optional: add your Claude API key
cp .env.example .env.local
# Edit .env.local → ANTHROPIC_API_KEY=your_key

npm run dev
```

Open http://localhost:3000. Works without an API key using built-in demo data.

## Deploy to Vercel

```bash
npx vercel
```

Or connect the repo in the Vercel dashboard and add `ANTHROPIC_API_KEY` as an environment variable.

## What I would build next

- Multiple service type templates with tailored prompts
- Brief history — save and revisit past analyses
- Export to PDF
- Rate calculator — suggest pricing based on scope
- Slack/email integration — analyze briefs from your inbox

---

*This is a Next.js project. Original bootstrap notes below.*

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
