import { NextRequest, NextResponse } from "next/server";
import type { ProposalFormData } from "@/lib/types";
import { generateMockProposal } from "@/lib/mockProposal";

export async function POST(req: NextRequest) {
  const body: ProposalFormData = await req.json();

  const {
    clientName,
    clientIndustry,
    projectType,
    projectDescription,
    deliverables,
    timeline,
    budget,
    tone,
  } = body;

  // Validate required fields
  if (!clientName || !projectDescription || !projectType) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 }
    );
  }

  // Use mock if no API key
  if (!process.env.OPENAI_API_KEY) {
    const proposal = generateMockProposal(body);
    return NextResponse.json({ proposal });
  }

  // Real OpenAI call
  try {
    const OpenAI = (await import("openai")).default;
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const toneDescriptions: Record<string, string> = {
      professional:
        "formal, confident, and business-appropriate — authoritative without being cold",
      friendly:
        "warm, approachable, and conversational — professional but human",
      premium:
        "elevated, refined, and aspirational — the tone of a luxury agency pitching a high-value client",
    };

    const systemPrompt = `You are an expert proposal writer who crafts compelling, persuasive business proposals. Your writing is clear, confident, and tailored to the client. Always respond in clean Markdown with the following exact section headers: ## Introduction, ## Project Understanding, ## Scope of Work, ## Timeline, ## Pricing Note, ## Call to Action. Never add any preamble or meta-commentary outside these sections.`;

    const userPrompt = `Write a complete, professional business proposal with the following details:

Client Name: ${clientName}
Client Industry: ${clientIndustry}
Project Type: ${projectType}
Project Description: ${projectDescription}
Key Deliverables: ${deliverables}
Timeline: ${timeline}
Budget / Investment: ${budget}
Tone: ${toneDescriptions[tone] || toneDescriptions.professional}

The proposal should feel tailored, not generic. Make it compelling and persuasive. Use Markdown formatting with the required section headers.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1800,
      temperature: 0.7,
    });

    const proposal =
      completion.choices[0]?.message?.content?.trim() ?? "No proposal generated.";
    return NextResponse.json({ proposal });
  } catch (err: unknown) {
    console.error("OpenAI error:", err);
    // Graceful fallback to mock on API error
    const proposal = generateMockProposal(body);
    return NextResponse.json({
      proposal,
      error: "AI service unavailable — showing sample proposal.",
    });
  }
}
