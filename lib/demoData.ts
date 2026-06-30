import type { AnalysisResult } from "@/types/analysis";

export const DEMO_RESULT: AnalysisResult = {
  clientWants: [
    "Proofreading and natural-sounding rewrite of Finnish website texts translated by AI",
    "Potential future work on ads and email copy (scope undefined)",
    "Quick turnaround — 'this week' implied as deadline",
    "Pricing information before committing",
  ],
  clarityScore: 42,
  missingInfo: [
    "Total word count or number of pages to proofread",
    "Target audience and brand voice guidelines",
    "Industry / sector of the business",
    "Specific deadline (day and time, not just 'this week')",
    "Budget range or rate expectations",
    "Format of deliverables (Google Docs, CMS, PDF?)",
    "Whether the original English source texts are available for reference",
  ],
  followUpQuestions: [
    "How many words or pages are the website texts roughly? Even a ballpark helps me quote accurately.",
    "Do you have the original English (or source language) texts, or only the Finnish AI translation?",
    "What's the exact deadline — is there a specific day this week you need it by?",
    "What industry is this for? It helps me match the right tone and terminology.",
    "For the ads and emails you mentioned — roughly when would that work start, and what's the volume?",
  ],
  redFlags: [
    "Undefined scope: 'not sure how much text there is yet' signals potential scope creep",
    "Vague urgency ('quite quickly') without a hard deadline may lead to unrealistic expectations",
    "No budget mentioned — client may not have a realistic figure in mind",
    "Future work (ads, emails) bundled in early without commitment — could be used to justify low rates now",
  ],
  riskLevel: "Medium",
  estimatedEffort: "2–6 hours for website texts (depending on word count). Budget 30–60 min for scoping and back-and-forth. Future ad/email work would be a separate project.",
  replyDraft: `Hi [Client name],

Thanks for reaching out — happy to help make those Finnish texts sound natural and on-brand!

Before I can give you a proper quote, I have a couple of quick questions:

1. Roughly how many words or pages are we talking about for the website texts?
2. Do you have the original source texts (the English version, or whatever the AI was translating from)?
3. Is there a specific day this week you need it done by?

Once I know the scope, I can get back to you quickly with a quote and timeline. If it's a reasonable volume, a turnaround of 1–2 business days is usually doable for me.

The ads and emails sound interesting too — let's sort the website first and then we can talk about what that might look like.

Looking forward to hearing from you!

[Your name]`,
  projectPlan: [
    {
      phase: "Scoping",
      tasks: [
        "Receive word count and source texts from client",
        "Review sample texts to assess complexity",
        "Confirm deadline and delivery format",
      ],
      duration: "Day 1",
    },
    {
      phase: "Proofreading & Rewriting",
      tasks: [
        "Review AI-translated Finnish texts",
        "Rewrite for natural flow and brand voice",
        "Terminology check for the client's industry",
      ],
      duration: "Day 2–3",
    },
    {
      phase: "Review & Delivery",
      tasks: [
        "Internal quality check",
        "Deliver in agreed format (tracked changes or clean copy)",
        "Offer one round of revisions",
      ],
      duration: "Day 3–4",
    },
  ],
  nextStep:
    "Send the reply draft to the client asking the three scoping questions. Do not quote a price until you have the word count.",
};
