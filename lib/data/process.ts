import type { ProcessStep } from "../types";
import type { Locale } from "../i18n";

// Four steps, no calls anywhere in the flow — from the first message to
// delivery everything runs in writing, which is also all the contact
// section asks for. Timelines beyond the confirmed 24h reply (site.ts
// contact.responseTime) stay soft ("afhankelijk van de omvang") rather
// than being invented as fixed commitments.
export const processByLocale: Record<Locale, ProcessStep[]> = {
  nl: [
    {
      stap: "1",
      titel: "Neem contact op",
      lead: "Vertel wat je aan het bouwen bent.",
      omschrijving:
        "Of je nu een nieuw merk, een website, content of iets op maat nodig hebt: begin met vertellen wat je in gedachten hebt.",
      tijdlijn: "Antwoord binnen 24 uur",
      diensten: ["Merkidentiteit", "Creative direction", "Strategie"],
    },
    {
      stap: "2",
      titel: "Kennismaking",
      lead: "De juiste richting voor je project vinden.",
      omschrijving:
        "We kijken naar je doelen, ideeën, omvang en budget, om te begrijpen wat er gemaakt moet worden en hoe we dat aanpakken.",
      tijdlijn: "Dezelfde week",
      diensten: ["Webdevelopment", "UX/UI-design", "AI-oplossingen"],
    },
    {
      stap: "3",
      titel: "Voorstel",
      lead: "Een helder plan voordat er iets gebouwd wordt.",
      omschrijving:
        "Je krijgt een duidelijke omschrijving, richting en prijs, zodat je precies weet wat we maken en wat je kunt verwachten.",
      tijdlijn: "Een paar dagen later",
      diensten: ["Art direction", "Contentcreatie", "AI-productcontent"],
    },
    {
      stap: "4",
      titel: "Productie en oplevering",
      lead: "Van eerste idee tot oplevering.",
      omschrijving:
        "We bouwen, maken, verfijnen en leveren, en brengen het project samen over design, techniek en content.",
      tijdlijn: "Afhankelijk van de omvang",
      diensten: ["Webdevelopment", "AI-development", "Video en motion", "AI op maat"],
    },
  ],

  en: [
    {
      stap: "1",
      titel: "Get in touch",
      lead: "Tell us what you're building.",
      omschrijving:
        "Whether you need a new brand, website, content or something more custom, start by telling us what you have in mind.",
      tijdlijn: "Reply within 24 hours",
      diensten: ["Brand Identity", "Creative Direction", "Strategy"],
    },
    {
      stap: "2",
      titel: "Introduction",
      lead: "Find the right direction for your project.",
      omschrijving:
        "We look at your goals, ideas, scope and budget to understand what needs to be created and how we can approach it.",
      tijdlijn: "Same week",
      diensten: ["Web Development", "UX / UI Design", "AI Solutions"],
    },
    {
      stap: "3",
      titel: "Proposal",
      lead: "A clear plan before anything gets built.",
      omschrijving:
        "You'll receive a clear scope, direction and quote, so you know exactly what we're making and what to expect.",
      tijdlijn: "A few days after",
      diensten: ["Art Direction", "Content Creation", "AI Product Content"],
    },
    {
      stap: "4",
      titel: "Production & delivery",
      lead: "From first idea to final delivery.",
      omschrijving:
        "We build, create, refine and deliver, bringing the project together across design, technology and content.",
      tijdlijn: "Depends on scope",
      diensten: ["Web Development", "AI Development", "Video & Motion", "Custom AI Solutions"],
    },
  ],
};
