import type { Chapter, Faq } from "./products";

/**
 * The English copy for the shop.
 *
 * Dutch is the source: the book itself is written in Dutch, every fact in
 * it was read out of the PDF, and products.ts stays the single place
 * where prices, files and dates live. This file only translates the
 * words.
 *
 * The title is left alone — it is the book's actual title. `languageNote`
 * is shown on the English pages so nobody buys a Dutch book by accident;
 * there is no English edition.
 */
export interface ProductCopy {
  subtitle: string;
  promise: string;
  description: string;
  languageNote: string;
  chapters: Pick<Chapter, "title" | "time" | "summary">[];
  extras: string[];
  requirements: string[];
  forYou: string[];
  notForYou: string[];
  faq: Faq[];
  /** By image path, so reordering the preview cannot shift a caption. */
  previewCaptions: Record<string, string>;
}

export const productsEn: Record<string, ProductCopy> = {
  "gewoon-beginnen-met-ai": {
    subtitle: "The step-by-step guide for over-60s",
    promise:
      "Learn to use AI with prompts you can copy word for word, at your own pace, without paying for anything.",
    description:
      "A practical 71-page guide for over-60s who want to learn to use AI. Nine short chapters, prompts you can copy straight across and real examples. Everything works with the free version of Gemini.",
    languageNote: "The book is written in Dutch. There is no English edition.",
    chapters: [
      {
        title: "Your first conversation with AI",
        time: "about 45 minutes",
        summary: "Talking to an AI assistant and asking questions that get useful answers.",
      },
      {
        title: "Let AI help you write",
        time: "about 45 minutes",
        summary: "Emails, letters, cards and awkward messages.",
      },
      {
        title: "Help with everyday things",
        time: "about 45 minutes",
        summary: "Travel, recipes, planning, and making sense of letters or forms.",
      },
      {
        title: "Restoring and colourising old photos",
        time: "30 to 45 minutes",
        summary: "Family photos sharp again, without the scratches and in colour.",
      },
      {
        title: "Better photos and your own cards",
        time: "about 45 minutes",
        summary: "Improving photos and making an invitation or greeting card yourself.",
      },
      {
        title: "A short film for the family",
        time: "about an hour",
        summary: "A short film for a birthday, anniversary or reunion.",
      },
      {
        title: "A simple website",
        time: "about an hour and a half",
        summary: "A page for your club, your hobby or your small business.",
      },
      {
        title: "Staying safe",
        time: "about 30 minutes",
        summary: "Fake messages, fake photos, cloned voices and your privacy.",
      },
      {
        title: "Keeping up without the stress",
        time: "about 20 minutes",
        summary: "How to keep up while everything keeps changing.",
      },
    ],
    extras: [
      "A prompt card with the best prompts on one sheet, ready to print.",
      "A glossary that explains AI words in plain language.",
      "A chapter called “When it doesn't work”, with fixes for the most common problems.",
      "Prompts you can copy and paste, with [brackets] for your own situation.",
      "Every chapter ends with a checklist, so you know you have it.",
    ],
    requirements: [
      "A smartphone, tablet or computer with internet.",
      "A free Google account. If you have Gmail or an Android phone, you already have one.",
      "Twenty minutes to an hour and a half per chapter.",
      "No money: everything in the book works with the free version.",
    ],
    forYou: [
      "You want to learn to use AI, but the explanations online move too fast.",
      "You learn best by doing something, not by reading about it.",
      "You want to know what to share and what not to, and how to spot a fake message.",
      "You want to restore old family photos or make a film for a celebration.",
      "Or you are giving it to your father or mother.",
    ],
    notForYou: [
      "You already use ChatGPT or Gemini every day. There is little new here for you.",
      "You are looking for programming, or AI for your job.",
      "You want a video course. This is a book to sit with and work through.",
    ],
    faq: [
      {
        question: "Do I need a paid subscription?",
        answer:
          "No. Everything in the book works with the free version of Gemini. If you get a prompt to “upgrade”, you can dismiss it. There is a chapter at the back about paid tools, for if you want more later.",
      },
      {
        question: "Can I print it?",
        answer:
          "Yes. It is an ordinary PDF without protection, so you can print the whole thing or a single page. The prompt card at the back was made to be printed and kept beside your phone.",
      },
      {
        question: "What can I read it on?",
        answer:
          "Your phone, tablet, laptop or computer. A PDF opens anywhere. Many people read it on a tablet beside them while doing the exercises on their phone.",
      },
      {
        question: "How do I get the book?",
        answer:
          "Right after you pay you get an email with a download button, usually within a minute. Nothing there? Have a look in your junk mail.",
      },
      {
        question: "I have lost my link. What now?",
        answer:
          "No problem. Enter your email address on the “Lost your link?” page and you will get a new one. The link in your email keeps working for 60 days, so you can download the book again later.",
      },
      {
        question: "Is paying safe?",
        answer:
          "Yes. You pay through Stripe, with iDEAL or your card. Umber never sees your account or card details; those stay with Stripe.",
      },
      {
        question: "What if I get stuck?",
        answer:
          "Email me and we will look at it together. The back of the book also has a chapter called “When it doesn't work” with the most common problems and how to solve them.",
      },
      {
        question: "Can I give it as a gift?",
        answer:
          "Yes. At checkout you can enter a second email address. The email with the book goes there as well.",
      },
    ],
    previewCaptions: {
      "/shop/boek/p01-omslag.webp": "The cover",
      "/shop/boek/p08-hoofdstuk-1.webp": "How every chapter opens",
      "/shop/boek/p10-vraagrecept.webp": "Prompts you can copy",
      "/shop/boek/p13-doorvragen.webp": "Following up and checking",
      "/shop/boek/p31-foto-herstellen.webp": "An old photo, before and after",
      "/shop/boek/p33-opdracht-herstellen.webp": "The prompt for restoring it",
      "/shop/boek/p45-uitnodiging.webp": "Making an invitation yourself",
      "/shop/boek/p67-promptkaart.webp": "The prompt card, ready to print",
    },
  },
};
