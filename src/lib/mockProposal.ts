import type { ProposalFormData } from "./types";

export function generateMockProposal(data: ProposalFormData): string {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `## Introduction

Dear ${data.clientName},

Thank you for considering us for your upcoming ${data.projectType} project. We are delighted by the opportunity to collaborate with a forward-thinking organization in the ${data.clientIndustry} space. This proposal outlines our understanding of your needs, our recommended approach, and the investment required to bring your vision to life.

We have crafted this proposal with care, and we are confident in our ability to deliver exceptional results that align with your goals.

## Project Understanding

Based on our conversations and your brief, we understand that you are seeking a trusted partner to execute the following:

${data.projectDescription}

Our team has deep experience working with clients in the ${data.clientIndustry} sector, and we recognize the unique challenges and opportunities that come with this domain. We are committed to approaching this engagement with the precision, creativity, and professionalism it deserves.

## Scope of Work

Our engagement will encompass the following core deliverables:

${data.deliverables
  .split(",")
  .map((d) => `- ${d.trim()}`)
  .join("\n")}

Each deliverable will be developed through our structured process — discovery, strategy, execution, and review — ensuring every output meets the highest standard before delivery. We will maintain transparent communication throughout, with regular check-ins and progress updates.

## Timeline

We propose to complete this project within **${data.timeline}**.

Our phased approach ensures milestones are met without compromising quality:

- **Phase 1 — Discovery & Strategy** (first third of the timeline): Kick-off sessions, stakeholder alignment, and detailed project roadmap.
- **Phase 2 — Execution** (core of the timeline): Hands-on delivery of all agreed deliverables, with iterative feedback loops.
- **Phase 3 — Review & Handoff** (final phase): QA, revisions, final delivery, and documentation.

All timelines are subject to your team's availability and prompt feedback at key review stages.

## Pricing Note

Based on the scope outlined above, the estimated investment for this engagement is **${data.budget}**.

This includes all deliverables listed, project management, and up to two rounds of revisions per deliverable. A detailed breakdown will be provided upon engagement confirmation.

*We are happy to discuss phased payment structures or adjusted scopes should you wish to explore alternatives.*

## Call to Action

We are excited about the potential of working together and are ready to get started as soon as you give the green light. To move forward, simply reply to this proposal or book a brief call so we can align on next steps.

Thank you once again for this opportunity, ${data.clientName}. We look forward to creating something exceptional together.

Warm regards,  
**Your Proposal Team**  
*${today}*`;
}
