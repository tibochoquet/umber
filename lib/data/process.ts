import type { ProcessStep } from "../types";

// From Tibo directly: "just get in touch, then a call/appointment, etc." —
// filled out to four steps on that shape. Timelines beyond the confirmed
// 24h reply (site.ts contact.responseTime) are kept soft/qualified
// ("depends on scope") rather than invented as fixed commitments.
export const processSteps: ProcessStep[] = [
  {
    stap: "01",
    titel: "Get in touch",
    omschrijving: "Email or call with what you need.",
    tijdlijn: "Reply within 24 hours",
  },
  {
    stap: "02",
    titel: "Intro call",
    omschrijving: "A short call to talk through scope, goals and budget.",
    tijdlijn: "Same week",
  },
  {
    stap: "03",
    titel: "Proposal",
    omschrijving: "A clear scope and quote based on what you actually need.",
    tijdlijn: "A few days after the call",
  },
  {
    stap: "04",
    titel: "Production & delivery",
    omschrijving: "Build, review, refine, deliver.",
    tijdlijn: "Depends on scope",
  },
];
