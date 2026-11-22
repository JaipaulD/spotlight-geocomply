import type { Stage, Status } from "./candidates";

export type NoteEntry = { id: string; author: string; timestamp: string; text: string };

export interface SpotlightCandidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  posting: string;
  stream: string;
  cohort: string;
  questionVersion: string;
  overall: number;
  cognitive: number;
  knowledge: number;
  date: string;
  rating: number;
  status: Status;
  stage: Stage;
  tags: string[];
  notes: string;
  noteHistory: NoteEntry[];
  choiceQ: number | null;
  suggestedQ: number | null;
  integrity: string;
  tabSwitches: number;
  fullscreenExits: number;
  loggedEvents: number;
  hasCoverLetter: boolean;
}

const NAMES = [
  "Aisha Chen", "Noah Williams", "Sofia Alvarez", "Ethan Nguyen", "Priya Raman",
  "Lucas Bergström", "Amara Okafor", "Liam Kowalski", "Olivia Martin", "Minh Tran",
  "Isabella Rossi", "Daniel Osei", "Hana Sato", "Maya Thornton", "Oliver Smith",
  "Linh Pham", "Zofia Nowak", "Arjun Mehta", "Emma Wilson", "Mateo Garcia",
  "Daniel Okafor", "Chloe Dubois", "Bao Le", "Kuba Wisniewski", "Sara Haddad",
  "Jack Brown", "Mai Vu", "Julia Zielinska", "Rohan Kapoor", "Ava Thompson",
  "Leo Nguyen", "Nadia Kaczmarek", "Finn Campbell", "An Nguyen", "Weronika Lis",
  "Kai Tanaka", "Elena Petrova", "Oscar Johansson", "Thao Dang", "Adam Mazur",
] as const;

const STAGES: Stage[] = ["Applied", "Screened", "Longlist", "HM Review", "1st Interview", "Offer"];
const STATUSES: Status[] = ["New", "Reviewed", "Shortlisted", "Reviewed"];

export const SPOTLIGHT_QUESTIONS_EN = [
  "Please tell us about yourself and why you think you'd be a good addition to the Marketing team at GeoComply?",
  "How has the way you use AI changed from when you first picked it up to now? Walk us through where you started and where you've landed, with a real example of something you do with it today that you wouldn't have thought to try at the start.",
  "This position will give you four months to work on something no one has fully built out before, and no one can fully spec for you. What parts about a challenge like this make you nervous? What parts make you excited?",
  "What is a skill, trait, or experience you have that may seem irrelevant on paper, but actually gives you an 'unfair advantage' for success in this role?",
] as const;

export const SPOTLIGHT_COHORT = "Marketing Automation · Summer 2026 · Cohort A";
export const SPOTLIGHT_QUESTION_VERSION = "MA-2026-Q3-v2";
export const SPOTLIGHT_VIDEOS = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
] as const;
export const spotlightVideoFor = (question: number) => SPOTLIGHT_VIDEOS[(question - 1) % SPOTLIGHT_VIDEOS.length] ?? SPOTLIGHT_VIDEOS[0];

function tagsFor(n: number) {
  if (n === 14) return ["ETP Pick"];
  if (n % 11 === 0) return ["Integrity Flag", "Needs Review"];
  if (n % 5 === 0) return ["HM Pick"];
  if (n % 3 === 0) return ["Needs Review"];
  return [];
}

export const SPOTLIGHT_SEED: SpotlightCandidate[] = NAMES.map((name, index) => {
  const n = index + 1;
  const id = String(n).padStart(3, "0");
  const overall = n === 14 ? 94 : n === 32 ? 88 : n === 21 ? 78 : 62 + ((n * 13) % 33);
  const cognitive = n === 14 ? 88 : Math.max(55, overall - 6 + (n % 7));
  const knowledge = n === 14 ? 100 : Math.min(100, overall + 4 - (n % 5));
  const isMaya = n === 14;
  return {
    id,
    name,
    email: `candidate${id}@example.com`,
    phone: `(604) 555-${String(1000 + n).slice(1)}`,
    location: n % 4 === 0 ? "Ho Chi Minh City, VN" : n % 4 === 1 ? "Vancouver, BC" : n % 4 === 2 ? "Warsaw, PL" : "Toronto, ON",
    posting: "G'intern Special Projects – Summer 2026",
    stream: "Marketing Automation Intern",
    cohort: SPOTLIGHT_COHORT,
    questionVersion: SPOTLIGHT_QUESTION_VERSION,
    overall,
    cognitive,
    knowledge,
    date: `Jul ${String(22 - (n % 12)).padStart(2, "0")}, 2026`,
    rating: isMaya ? 3 : n % 6 === 0 ? 2 : n % 4 === 0 ? 4 : 0,
    status: isMaya ? "Shortlisted" : n === 21 ? "New" : STATUSES[n % STATUSES.length] ?? "New",
    stage: isMaya ? "HM Review" : n === 21 ? "Screened" : STAGES[n % 5] ?? "Applied",
    tags: tagsFor(n),
    notes: "",
    noteHistory: isMaya ? [{ id: "note-014-seed", author: "JD", timestamp: "Nov 21, 2026 · 4:10 PM", text: "Strong example of structured discovery and rapid validation in Q3." }] : [],
    choiceQ: isMaya ? 2 : ((n + 1) % 4) + 1,
    suggestedQ: isMaya ? 3 : n % 7 === 0 ? null : ((n * 3) % 4) + 1,
    integrity: n % 11 === 0 ? "Review two navigation events before proceeding." : "No unexpected assessment events detected.",
    tabSwitches: n % 11 === 0 ? 2 : 0,
    fullscreenExits: n % 11 === 0 ? 1 : 0,
    loggedEvents: n % 11 === 0 ? 3 : 0,
    hasCoverLetter: n % 6 !== 0,
  };
});

export type SpectrumTheme = "unclear" | "learning" | "validation";
export interface SpectrumResponse {
  candidate: SpotlightCandidate;
  score: number;
  themes: SpectrumTheme[];
}

const SCORES = [
  32, 45, 28, 61, 39, 55, 47, 68, 36, 58,
  43, 72, 49, 91, 31, 63, 41, 57, 35, 66,
  52, 74, 38, 60, 46, 70, 33, 56, 44, 76,
  50, 78, 37, 62, 48, 69, 40, 59, 42, 64,
] as const;
const UNCLEAR = new Set(Array.from({ length: 28 }, (_, index) => index + 1));
const LEARNING = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 21, 24, 27, 30, 32, 36]);
const VALIDATION = new Set([7, 14, 21, 32]);

/** One seeded response per eligible applicant; ranks and ticks derive from these content scores. */
export const SPECTRUM_RESPONSES: SpectrumResponse[] = SPOTLIGHT_SEED.map((candidate, index) => {
  const n = index + 1;
  const themes: SpectrumTheme[] = [];
  if (UNCLEAR.has(n)) themes.push("unclear");
  if (LEARNING.has(n)) themes.push("learning");
  if (VALIDATION.has(n)) themes.push("validation");
  return { candidate, score: SCORES[index] ?? 0, themes };
});

export function orderedSpectrum() {
  return [...SPECTRUM_RESPONSES].sort((a, b) => a.score - b.score || a.candidate.id.localeCompare(b.candidate.id));
}

export function spectrumPercentile(candidateId: string) {
  const ordered = orderedSpectrum();
  const rank = ordered.findIndex((response) => response.candidate.id === candidateId);
  return rank < 0 ? 0 : Math.round((rank / (ordered.length - 1)) * 100);
}

export function spectrumBandFor(candidateId: string) {
  return Math.min(4, Math.floor(spectrumPercentile(candidateId) / 20));
}

export function responsesInBand(band: number) {
  return orderedSpectrum().filter((response) => spectrumBandFor(response.candidate.id) === band);
}

export function themeCount(theme: SpectrumTheme) {
  return SPECTRUM_RESPONSES.filter((response) => response.themes.includes(theme)).length;
}

export type TranscriptSegment = { time: number; text: string };

export function transcriptFor(candidateId: string, question: number): TranscriptSegment[] {
  if (candidateId === "014" && question === 3) return [
    { time: 1, text: "The unclear part is knowing whether I am solving the real problem, so I would begin with short stakeholder discovery conversations." },
    { time: 3, text: "I would write down my assumptions, build the smallest useful prototype, and put it in front of people within the first two weeks." },
    { time: 4, text: "Their feedback would let me validate or change the plan quickly. That uncertainty is what makes the challenge exciting." },
  ];
  if (candidateId === "021" && question === 3) return [
    { time: 1, text: "I would be nervous about spending time on the wrong thing, especially without a complete specification." },
    { time: 3, text: "I would ask stakeholders what success looks like, list my assumptions, and agree on a small first milestone." },
    { time: 4, text: "A rough prototype and regular feedback would help me learn quickly while keeping the work aligned." },
  ];
  return [
    { time: 1, text: `In response to question ${question}, I would start by clarifying the outcome and the people who need it.` },
    { time: 3, text: "I have learned to break unfamiliar work into a small experiment, ask for feedback, and adjust the next step." },
    { time: 4, text: "That approach helps me stay practical, communicate openly, and make progress without pretending to have every answer." },
  ];
}

export function formatTimestamp(seconds: number) {
  return `00:${String(seconds).padStart(2, "0")}`;
}
