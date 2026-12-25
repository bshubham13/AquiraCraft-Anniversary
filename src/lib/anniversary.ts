import {
  LIMITS,
  SAMPLE_STORY,
  type AnniversaryStory,
  type Chapter,
} from "@/data/anniversary";

export interface StoryDraft {
  from: string;
  to: string;
  since: string;
  message: string;
}

export type DraftField = keyof StoryDraft;
export type DraftErrors = Partial<Record<DraftField, string>>;

export type HashResolution =
  | { kind: "sample" }
  | { kind: "story"; story: AnniversaryStory }
  | { kind: "invalid" };

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];

const TENS = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];

const DAY_MS = 86_400_000;

export function capitalize(value: string): string {
  return value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value;
}

export function numberWord(value: number): string {
  const n = Math.floor(Number.isFinite(value) ? value : 0);
  if (n < 0) return String(n);
  if (n < 20) return ONES[n];
  if (n < 100) {
    const remainder = n % 10;
    return `${TENS[Math.floor(n / 10)]}${remainder ? `-${ONES[remainder]}` : ""}`;
  }
  if (n < 1000) {
    const hundreds = Math.floor(n / 100);
    const remainder = n % 100;
    return `${ONES[hundreds]} hundred${remainder ? ` ${numberWord(remainder)}` : ""}`;
  }
  return String(n);
}

export function parseIsoDate(
  iso: string,
): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function todayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function yearsSince(iso: string, now: Date = new Date()): number {
  const parts = parseIsoDate(iso);
  if (!parts) return 0;
  let years = now.getFullYear() - parts.year;
  const currentMonth = now.getMonth() + 1;
  if (
    currentMonth < parts.month ||
    (currentMonth === parts.month && now.getDate() < parts.day)
  ) {
    years -= 1;
  }
  return Math.max(0, years);
}

export function daysSince(iso: string, now: Date = new Date()): number {
  const parts = parseIsoDate(iso);
  if (!parts) return 0;
  const start = Date.UTC(parts.year, parts.month - 1, parts.day);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.floor((today - start) / DAY_MS));
}

export function formatMonthYear(iso: string): string {
  const parts = parseIsoDate(iso);
  if (!parts) return "";
  return `${MONTHS[parts.month - 1]} ${parts.year}`;
}

export function formatLongDate(iso: string): string {
  const parts = parseIsoDate(iso);
  if (!parts) return "";
  return `${parts.day} ${MONTHS[parts.month - 1]} ${parts.year}`;
}

export function formatDays(days: number): string {
  return new Intl.NumberFormat("en-US").format(Math.max(0, Math.floor(days)));
}

export interface YearsCopy {
  phrase: string;
  lower: string;
  ofUs: string;
  short: string;
  chapterHeading: string;
  togetherLine: string;
}

export function yearsCopy(years: number): YearsCopy {
  const y = Math.max(0, Math.floor(Number.isFinite(years) ? years : 0));
  if (y === 0) {
    return {
      phrase: "A new beginning",
      lower: "a new beginning",
      ofUs: "The very beginning of us",
      short: "Less than a year",
      chapterHeading: "The story so far, in five chapters.",
      togetherLine: "The story begins",
    };
  }
  if (y === 1) {
    return {
      phrase: "One year",
      lower: "one year",
      ofUs: "One year of us",
      short: "1 year",
      chapterHeading: "One year, five chapters.",
      togetherLine: "One year together",
    };
  }
  const word = capitalize(numberWord(y));
  return {
    phrase: `${word} years`,
    lower: `${word.toLowerCase()} years`,
    ofUs: `${word} years of us`,
    short: `${y} years`,
    chapterHeading: `${word} years, five chapters.`,
    togetherLine: `${word} years together`,
  };
}

export function daysCopy(iso: string, now: Date = new Date()): string {
  const days = daysSince(iso, now);
  if (days === 0) return "Day one";
  if (days === 1) return "1 day";
  return `${formatDays(days)} days`;
}

export function initialsOf(name: string): string {
  const match = name.match(/[\p{L}\p{N}]/u);
  return match ? match[0].toUpperCase() : "•";
}

export function messageToParagraphs(message: string): string[] {
  return message
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function splitSentences(paragraph: string): string[] {
  const matches = paragraph.match(/[^.!?…]+(?:[.!?…]+[”’"')]*|$)/g);
  if (!matches) return [paragraph];
  const sentences = matches.map((sentence) => sentence.trim()).filter(Boolean);
  return sentences.length > 0 ? sentences : [paragraph];
}

export function letterParagraphs(message: string): string[][] {
  return messageToParagraphs(message).map(splitSentences);
}

export function zoomedYears(value: number): number {
  return Math.max(0, Math.min(LIMITS.years, Math.floor(value)));
}

export function chapterMarkers(
  since: string,
  years: number,
): [string, string, string, string, string] {
  const parts = parseIsoDate(since);
  const safeYears = zoomedYears(years);
  if (safeYears >= 4 && parts) {
    return [
      String(parts.year),
      String(parts.year + Math.floor(safeYears / 4)),
      String(parts.year + Math.floor(safeYears / 2)),
      String(parts.year + Math.floor((safeYears * 3) / 4)),
      "Now",
    ];
  }
  return ["Then", "Soon after", "The middle", "The deepening", "Now"];
}

export function chaptersFor(
  story: AnniversaryStory,
  sampleChapters: Chapter[],
  defaultChapters: Chapter[],
  isSample: boolean,
): Chapter[] {
  return isSample ? sampleChapters : defaultChapters;
}

export function normalizeName(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function normalizeMessage(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function validateDraft(
  draft: StoryDraft,
  now: Date = new Date(),
): DraftErrors {
  const errors: DraftErrors = {};
  const from = normalizeName(draft.from);
  const to = normalizeName(draft.to);
  const message = normalizeMessage(draft.message);
  const since = draft.since.trim();

  if (!from) {
    errors.from = "Add your name so they know who it's from.";
  } else if (!/[\p{L}\p{N}]/u.test(from)) {
    errors.from = "Use at least one letter in your name.";
  } else if (from.length > LIMITS.name) {
    errors.from = `Keep your name to ${LIMITS.name} characters or fewer.`;
  }

  if (!to) {
    errors.to = "Add their name — this journey is for them.";
  } else if (!/[\p{L}\p{N}]/u.test(to)) {
    errors.to = "Use at least one letter in their name.";
  } else if (to.length > LIMITS.name) {
    errors.to = `Keep their name to ${LIMITS.name} characters or fewer.`;
  }

  if (!since) {
    errors.since = "Add the day you became “us”.";
  } else if (!parseIsoDate(since)) {
    errors.since = "Enter a valid date to see your years together.";
  } else if (since > todayIso(now)) {
    errors.since = "Your anniversary date can't be in the future.";
  } else if (yearsSince(since, now) > LIMITS.years) {
    errors.since = "Choose a date a little closer to today.";
  }

  if (!message) {
    errors.message = "Write a few words for them first.";
  } else if (message.length < 2) {
    errors.message = "Write a little more — even one short sentence";
  } else if (message.length > LIMITS.message) {
    errors.message = `Your message is ${message.length - LIMITS.message} characters over the limit.`;
  }

  return errors;
}

export function draftToStory(
  draft: StoryDraft,
  now: Date = new Date(),
): AnniversaryStory | null {
  if (Object.keys(validateDraft(draft, now)).length > 0) return null;
  const since = draft.since.trim();
  return {
    from: normalizeName(draft.from),
    to: normalizeName(draft.to),
    since,
    years: yearsSince(since, now),
    message: normalizeMessage(draft.message),
  };
}

export function sampleStory(now: Date = new Date()): AnniversaryStory {
  return {
    from: SAMPLE_STORY.from,
    to: SAMPLE_STORY.to,
    since: SAMPLE_STORY.since,
    years: yearsSince(SAMPLE_STORY.since, now),
    message: SAMPLE_STORY.message,
  };
}

interface EncodedPayload {
  v: 1;
  a: string;
  b: string;
  d: string;
  y: number;
  m: string;
}

export function encodeStory(story: AnniversaryStory): string {
  const payload: EncodedPayload = {
    v: 1,
    a: story.from,
    b: story.to,
    d: story.since,
    y: story.years,
    m: story.message,
  };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function decodeStoryToken(token: string): AnniversaryStory | null {
  if (!token || token.length > 4096 || !/^[A-Za-z0-9_-]+$/.test(token)) {
    return null;
  }
  try {
    const padded = token.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const parsed: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );
    if (!parsed || typeof parsed !== "object") return null;
    const payload = parsed as Record<string, unknown>;
    if (
      payload.v !== 1 ||
      typeof payload.a !== "string" ||
      typeof payload.b !== "string" ||
      typeof payload.d !== "string" ||
      typeof payload.y !== "number" ||
      typeof payload.m !== "string"
    ) {
      return null;
    }
    const from = normalizeName(payload.a);
    const to = normalizeName(payload.b);
    const message = normalizeMessage(payload.m);
    const since = payload.d.trim();
    if (
      from.length < 1 ||
      from.length > LIMITS.name ||
      to.length < 1 ||
      to.length > LIMITS.name ||
      !parseIsoDate(since) ||
      !Number.isInteger(payload.y) ||
      payload.y < 0 ||
      payload.y > LIMITS.years ||
      message.length < 2 ||
      message.length > LIMITS.message
    ) {
      return null;
    }
    return { from, to, since, years: payload.y, message };
  } catch {
    return null;
  }
}

export function resolveStoryHash(hash: string): HashResolution {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw || raw === "sample") return { kind: "sample" };
  let token: string | null = null;
  try {
    const params = new URLSearchParams(raw);
    token = params.get("d");
    if (!token && raw.startsWith("d=")) token = raw.slice(2);
  } catch {
    return { kind: "invalid" };
  }
  if (!token) return { kind: "invalid" };
  const story = decodeStoryToken(token);
  return story ? { kind: "story", story } : { kind: "invalid" };
}

export function buildStoryUrl(story: AnniversaryStory, baseHref: string): string {
  const url = new URL(baseHref);
  const basePath = url.pathname.replace(/\/story\/?$/, "").replace(/\/$/, "");
  url.pathname = `${basePath}/story`;
  url.search = "";
  url.hash = `d=${encodeStory(story)}`;
  return url.toString();
}

export function shareMessage(story: AnniversaryStory, url: string): string {
  return `I made something for you, ${story.to}. Open it when you have a quiet moment: ${url}`;
}

export function whatsappShareUrl(story: AnniversaryStory, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(shareMessage(story, url))}`;
}
