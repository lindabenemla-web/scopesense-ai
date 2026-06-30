import { NextRequest, NextResponse } from "next/server";
import type { AnalysisInput, AnalysisResult } from "@/types/analysis";
import { DEMO_RESULT } from "@/lib/demoData";

export async function POST(req: NextRequest) {
  const input: AnalysisInput = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    await new Promise((r) => setTimeout(r, 1200)); // simulate latency
    return NextResponse.json(DEMO_RESULT);
  }

  const Anthropic = (await import("@anthropic-ai/sdk")).default;
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const systemPrompt = `You are an expert freelance project analyst. Analyze client briefs for freelancers and return a structured JSON response. Be specific and practical — avoid generic advice. The freelancer's service type is: ${input.serviceType}.`;

  const userPrompt = `Analyze this client message and return a JSON object with the following structure:

{
  "clientWants": string[],           // 3-5 clear bullet points of what the client actually wants
  "clarityScore": number,            // 0-100, how clear and complete the brief is
  "missingInfo": string[],           // concrete things missing from the brief
  "followUpQuestions": string[],     // 4-6 specific questions to ask the client
  "redFlags": string[],              // risks, vague commitments, scope creep signals
  "riskLevel": "Low" | "Medium" | "High",
  "estimatedEffort": string,         // realistic time estimate with caveats
  "replyDraft": string,              // a ${input.tone.toLowerCase()} reply email draft, ready to send (use [Your name] placeholder)
  "projectPlan": [                   // 3-4 phases
    {
      "phase": string,
      "tasks": string[],
      "duration": string
    }
  ],
  "nextStep": string                 // single most important thing to do right now
}

Client message:
"${input.message}"

Service type: ${input.serviceType}
Deadline: ${input.deadline || "Not specified"}
Budget: ${input.budget || "Not specified"}
Preferred reply tone: ${input.tone}

Return only valid JSON, no markdown or code fences.`;

  const message = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 2000,
    messages: [{ role: "user", content: userPrompt }],
    system: systemPrompt,
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";
  const result: AnalysisResult = JSON.parse(text);

  return NextResponse.json(result);
}
