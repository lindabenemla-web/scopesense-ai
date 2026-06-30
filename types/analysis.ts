export interface AnalysisInput {
  message: string;
  serviceType: string;
  deadline: string;
  budget: string;
  tone: "Friendly" | "Professional" | "Direct";
}

export interface ProjectPlanItem {
  phase: string;
  tasks: string[];
  duration: string;
}

export interface AnalysisResult {
  clientWants: string[];
  clarityScore: number;
  missingInfo: string[];
  followUpQuestions: string[];
  redFlags: string[];
  riskLevel: "Low" | "Medium" | "High";
  estimatedEffort: string;
  replyDraft: string;
  projectPlan: ProjectPlanItem[];
  nextStep: string;
}
