export const BRAND = {
  name: "AquiraCraft",
  email: "aquiracraft@gmail.com",
  title: "Anniversary Experience — Every year, I choose you | AquiraCraft",
  description:
    "AquiraCraft turns your names, your years and your words into a private, cinematic anniversary experience — one link, seven chapters, made to be opened by one person.",
} as const;

export const LIMITS = {
  name: 28,
  message: 520,
  years: 150,
} as const;

export type ChapterArt = "dawn" | "amber" | "tide" | "night" | "bloom";

export interface Chapter {
  title: string;
  caption: string;
  art: ChapterArt;
}

export interface AnniversaryStory {
  from: string;
  to: string;
  since: string;
  years: number;
  message: string;
}

export interface JourneyStage {
  number: string;
  title: string;
  note: string;
}

export const SAMPLE_STORY = {
  from: "Aarav",
  to: "Meera",
  since: "2019-06-14",
  message:
    "Seven years ago, you said yes to a coffee that lasted four hours. I thought I was falling for your laugh. Then I met the way you stay — through long weeks, quiet mornings, and every version of me still learning to be.\n\nYou make ordinary rooms feel like somewhere worth coming home to. Thank you for the patience, the mischief, the second chances, and for choosing us even on the days we were hard to choose.\n\nIf I had my life to live again, I would find you sooner — and choose you all over again.",
} as const;

export const SAMPLE_CHAPTERS: Chapter[] = [
  {
    title: "First light",
    caption: "A coffee that stretched into four hours.",
    art: "dawn",
  },
  {
    title: "The golden hour",
    caption: "A small home filled with your kind of laughter.",
    art: "amber",
  },
  {
    title: "The weather",
    caption: "The year we learned to hold on without holding too tight.",
    art: "tide",
  },
  {
    title: "The long way home",
    caption: "Long roads, late arrivals, and your voice as the soundtrack.",
    art: "night",
  },
  {
    title: "Still choosing",
    caption: "Today, and every ordinary Tuesday after.",
    art: "bloom",
  },
];

export const DEFAULT_CHAPTERS: Chapter[] = [
  {
    title: "The beginning",
    caption: "It started with a hello that stayed.",
    art: "dawn",
  },
  {
    title: "The becoming",
    caption: "Two lives learning the shape of each other.",
    art: "amber",
  },
  {
    title: "The middle",
    caption: "All the ordinary days that quietly became everything.",
    art: "tide",
  },
  {
    title: "The deepening",
    caption: "Through every season, we kept choosing us.",
    art: "night",
  },
  {
    title: "Still choosing",
    caption: "Today, and every year I get with you.",
    art: "bloom",
  },
];

export const SAMPLE_REASONS: string[] = [
  "For the way you turn an ordinary Tuesday into something I look forward to.",
  "For your laugh — the one I could find in a room full of noise.",
  "For staying gentle with me while I was still learning how to be soft.",
  "For making “us” feel less like a decision and more like coming home.",
];

export const DEFAULT_REASONS: string[] = [
  "For the way ordinary days feel lighter beside you.",
  "For the laugh I would recognise anywhere.",
  "For the kindness you leave behind in every room.",
  "For making the choice feel effortless, even when life isn't.",
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: "01",
    title: "The Invitation",
    note: "A wax seal bearing your initials, waiting to be broken.",
  },
  {
    number: "02",
    title: "The Names",
    note: "Your two names gather out of golden sparks.",
  },
  {
    number: "03",
    title: "The Years",
    note: "Five luminous frames, one for each chapter of us.",
  },
  {
    number: "04",
    title: "The Reasons",
    note: "Four quiet truths you can tap open, one by one.",
  },
  {
    number: "05",
    title: "The Letter",
    note: "What you wrote, revealed line by line on ivory paper.",
  },
  {
    number: "06",
    title: "The Vows",
    note: "Two golden rings move through the dark and become one light.",
  },
  {
    number: "07",
    title: "Forever",
    note: "A promise written in sparks: every year, I choose you.",
  },
];

export const STORY_CHAPTERS = [
  { number: "02", name: "Names" },
  { number: "03", name: "Years" },
  { number: "04", name: "Reasons" },
  { number: "05", name: "Letter" },
  { number: "06", name: "Vows" },
  { number: "07", name: "Forever" },
] as const;
