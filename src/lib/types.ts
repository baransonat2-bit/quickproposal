export type Tone = "professional" | "friendly" | "premium";

export interface ProposalFormData {
  clientName: string;
  clientIndustry: string;
  projectType: string;
  projectDescription: string;
  deliverables: string;
  timeline: string;
  budget: string;
  tone: Tone;
}

export interface ProposalResponse {
  proposal: string;
  error?: string;
}
