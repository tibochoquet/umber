import type { ProcessStep } from "../types";

// Four steps, no calls anywhere in the flow — from the first message to
// delivery everything runs in writing, which is also all the contact
// section asks for. Timelines beyond the confirmed 24h reply (site.ts
// contact.responseTime) stay soft ("depends on scope") rather than being
// invented as fixed commitments.
export const processSteps: ProcessStep[] = [
  {
    stap: "01",
    titel: "Get in touch",
    lead: "Tell us what you're building.",
    omschrijving:
      "Whether you need a new brand, website, content or something more custom, start by telling us what you have in mind.",
    tijdlijn: "Reply within 24 hours",
    diensten: ["Brand Identity", "Creative Direction", "Strategy"],
  },
  {
    stap: "02",
    titel: "Introduction",
    lead: "Find the right direction for your project.",
    omschrijving:
      "We look at your goals, ideas, scope and budget to understand what needs to be created and how we can approach it.",
    tijdlijn: "Same week",
    diensten: ["Web Development", "UX / UI Design", "AI Solutions"],
  },
  {
    stap: "03",
    titel: "Proposal",
    lead: "A clear plan before anything gets built.",
    omschrijving:
      "You'll receive a clear scope, direction and quote, so you know exactly what we're making and what to expect.",
    tijdlijn: "A few days after",
    diensten: ["Art Direction", "Content Creation", "AI Product Content"],
  },
  {
    stap: "04",
    titel: "Production & delivery",
    lead: "From first idea to final delivery.",
    omschrijving:
      "We build, create, refine and deliver — bringing the project together across design, technology and content.",
    tijdlijn: "Depends on scope",
    diensten: ["Web Development", "AI Development", "Video & Motion", "Custom AI Solutions"],
  },
];
