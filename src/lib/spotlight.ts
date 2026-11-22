import type { Stage, Status } from "./candidates";

export type NoteEntry = { id: string; author: string; timestamp: string; text: string };
export type LeverFeedbackEntry = { id: string; type: "Interview" | "Review"; author: string; timestamp: string; text: string };
export type AssessmentTestDetail = { answered: number; total: number; timeMinutes: number };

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
  choiceQ: number;
  suggestedQ: number;
  integrity: string;
  tabSwitches: number;
  fullscreenExits: number;
  loggedEvents: number;
  hasCoverLetter: boolean;
  videoSubmitted: boolean;
  profileUrl: string | null;
  feedback: LeverFeedbackEntry[];
  answerBreakdown: {
    cognitive: AssessmentTestDetail;
    knowledge: AssessmentTestDetail;
  };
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
const SEED_STATUSES: Status[] = ["New", "Reviewed", "Shortlisted", "Rejected"];

export const SPOTLIGHT_QUESTIONS_EN = [
  "Tell us about yourself and why you want to work at GeoComply.",
  "Tell us about a time you noticed a problem and did something about it.",
  "When you're given a task and aren't sure how to begin, what would you do?",
  "Tell us about a time your plans changed unexpectedly. What happened, and what did you do?",
] as const;

export const SPOTLIGHT_COHORT = "Marketing Automation · Summer 2026 · Cohort A";
export const SPOTLIGHT_QUESTION_VERSION = "MA-2026-v1";
export const SPOTLIGHT_VIDEOS = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
] as const;
export const spotlightVideoFor = (question: number) => SPOTLIGHT_VIDEOS[(question - 1) % SPOTLIGHT_VIDEOS.length] ?? SPOTLIGHT_VIDEOS[0];

export type ResponseThemeId = "manager" | "research" | "steps" | "test";
export const RESPONSE_THEME_IDS: ResponseThemeId[] = ["manager", "research", "steps", "test"];

const MANAGER = new Set(Array.from({ length: 26 }, (_, index) => index + 1));
const RESEARCH = new Set(Array.from({ length: 18 }, (_, index) => index + 23));
const STEPS = new Set(Array.from({ length: 14 }, (_, index) => index + 9));
const TEST = new Set([7, 14, 21, 28, 32, 36]);
const THEME_MEMBERS: Record<ResponseThemeId, Set<number>> = {
  manager: MANAGER,
  research: RESEARCH,
  steps: STEPS,
  test: TEST,
};

export const THEME_EXCERPTS: Record<ResponseThemeId, string> = {
  manager: "I would ask my manager for clarification about the expected outcome.",
  research: "I would research the task independently before choosing an approach.",
  steps: "I would break the task into smaller steps and work through them one at a time.",
  test: "I would create a small test, get feedback, and then decide how to proceed.",
};

function tagsFor(n: number) {
  if (n === 14) return ["ETP Pick"];
  if (n % 11 === 0) return ["Integrity Flag", "Needs Review"];
  if (n % 5 === 0) return ["HM Pick"];
  if (n % 3 === 0) return ["Needs Review"];
  return [];
}

export function ratingForScore(overall: number) {
  if (overall >= 90) return 5;
  if (overall >= 80) return 4;
  if (overall >= 70) return 3;
  if (overall >= 60) return 2;
  return 1;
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
    rating: ratingForScore(overall),
    status: isMaya ? "Shortlisted" : n === 21 ? "New" : SEED_STATUSES[n % SEED_STATUSES.length] ?? "New",
    stage: isMaya ? "HM Review" : n === 21 ? "Screened" : STAGES[n % 5] ?? "Applied",
    tags: tagsFor(n),
    notes: "",
    noteHistory: isMaya ? [{ id: "note-014-seed", author: "JD", timestamp: "Nov 21, 2026 · 4:10 PM", text: "Q3 includes a small test and a feedback loop." }] : [],
    choiceQ: isMaya ? 2 : ((n + 1) % 4) + 1,
    suggestedQ: 3,
    integrity: n % 11 === 0 ? "Review two navigation events before proceeding." : "No unexpected assessment events detected.",
    tabSwitches: n % 11 === 0 ? 2 : 0,
    fullscreenExits: n % 11 === 0 ? 1 : 0,
    loggedEvents: n % 11 === 0 ? 3 : 0,
    hasCoverLetter: n % 6 !== 0,
    videoSubmitted: true,
    profileUrl: isMaya ? "https://example.com/demo-candidates/014" : null,
    feedback: isMaya ? [{ id: "feedback-014-seed", type: "Review", author: "Alex R. · Demo reviewer", timestamp: "Nov 21, 2026 · 3:45 PM", text: "Clear examples in the application. Confirm internship availability during the next conversation." }] : [],
    answerBreakdown: {
      cognitive: { answered: 20, total: 20, timeMinutes: 12 + (n % 5) },
      knowledge: { answered: 15, total: 15, timeMinutes: 8 + (n % 4) },
    },
  };
});

export interface QuestionThemeResponse {
  candidate: SpotlightCandidate;
  question: 3;
  themes: ResponseThemeId[];
}

/** Fictional Q3 demo data. Themes may overlap, so counts intentionally do not sum to 40. */
export const QUESTION_THEME_RESPONSES: QuestionThemeResponse[] = SPOTLIGHT_SEED.map((candidate, index) => ({
  candidate,
  question: 3,
  themes: RESPONSE_THEME_IDS.filter((theme) => THEME_MEMBERS[theme].has(index + 1)),
}));

export function responsesForTheme(theme: ResponseThemeId) {
  return QUESTION_THEME_RESPONSES.filter((response) => response.themes.includes(theme));
}

export function themeCount(theme: ResponseThemeId) {
  return responsesForTheme(theme).length;
}

export function themesForCandidate(candidateId: string) {
  return QUESTION_THEME_RESPONSES.find((response) => response.candidate.id === candidateId)?.themes ?? [];
}

const SPOTPICK_REASON_PRIORITY: ResponseThemeId[] = ["test", "steps", "research", "manager"];

/** Every demo SpotPick points to an approach present in that candidate's Q3 transcript. */
export function spotPickThemeFor(candidateId: string): ResponseThemeId {
  const themes = themesForCandidate(candidateId);
  const theme = SPOTPICK_REASON_PRIORITY.find((item) => themes.includes(item));
  if (!theme) throw new Error(`Missing transcript-backed SpotPick theme for candidate ${candidateId}`);
  return theme;
}

export type TranscriptSegment = { time: number; text: string };

export function transcriptFor(candidateId: string, question: number): TranscriptSegment[] {
  if (question === 3) {
    const themes = themesForCandidate(candidateId);
    return themes.map((theme, index) => ({ time: 1 + index * 4, text: THEME_EXCERPTS[theme] }));
  }
  if (question === 1) return [
    { time: 1, text: "I study marketing and enjoy turning customer questions into clear, useful campaigns." },
    { time: 5, text: "GeoComply interests me because I would like to learn how trust and technology work together in a global team." },
  ];
  if (question === 2) return [
    { time: 1, text: "I noticed that our student club was losing track of event registrations in several spreadsheets." },
    { time: 5, text: "I suggested one shared form, tested it with the team, and helped everyone move to the new process." },
  ];
  return [
    { time: 1, text: "At a volunteer event, our planned registration desk became unavailable an hour before doors opened." },
    { time: 5, text: "I helped move check-in outside, made clear signs, and checked with the team that guests could still find us." },
  ];
}

export function formatTimestamp(seconds: number) {
  return `00:${String(seconds).padStart(2, "0")}`;
}
