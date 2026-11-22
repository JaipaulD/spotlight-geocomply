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

export type ResponseThemeId =
  | "purpose" | "customer" | "craft" | "global"
  | "ownership" | "process" | "collaboration" | "results"
  | "manager" | "research" | "steps" | "test"
  | "replan" | "communicate" | "prioritize" | "backup";

const THEME_QUESTION: Record<ResponseThemeId, number> = {
  purpose: 1, customer: 1, craft: 1, global: 1,
  ownership: 2, process: 2, collaboration: 2, results: 2,
  manager: 3, research: 3, steps: 3, test: 3,
  replan: 4, communicate: 4, prioritize: 4, backup: 4,
};

export const RESPONSE_THEME_IDS = Object.keys(THEME_QUESTION) as ResponseThemeId[];
export const themeIdsForQuestion = (question: number) => RESPONSE_THEME_IDS.filter((theme) => THEME_QUESTION[theme] === question);

const THEME_MEMBERS: Record<ResponseThemeId, Set<number>> = {
  purpose: new Set(Array.from({ length: 16 }, (_, index) => index + 1)),
  customer: new Set(Array.from({ length: 20 }, (_, index) => index + 5)),
  craft: new Set(Array.from({ length: 16 }, (_, index) => index + 17)),
  global: new Set([...Array.from({ length: 8 }, (_, index) => index + 33), 2]),
  ownership: new Set(Array.from({ length: 12 }, (_, index) => index + 1)),
  process: new Set(Array.from({ length: 16 }, (_, index) => index + 7)),
  collaboration: new Set(Array.from({ length: 15 }, (_, index) => index + 18)),
  results: new Set([...Array.from({ length: 13 }, (_, index) => index + 28), 4, 11]),
  manager: new Set(Array.from({ length: 26 }, (_, index) => index + 1)),
  research: new Set(Array.from({ length: 18 }, (_, index) => index + 23)),
  steps: new Set(Array.from({ length: 14 }, (_, index) => index + 9)),
  test: new Set([7, 14, 21, 28, 32, 36]),
  replan: new Set(Array.from({ length: 14 }, (_, index) => index + 1)),
  communicate: new Set(Array.from({ length: 16 }, (_, index) => index + 9)),
  prioritize: new Set(Array.from({ length: 14 }, (_, index) => index + 21)),
  backup: new Set([...Array.from({ length: 10 }, (_, index) => index + 31), 6, 12, 19, 23]),
};

export const THEME_EXCERPTS: Record<ResponseThemeId, string> = {
  purpose: "I want to help make online trust and compliance easier for people and businesses to understand.",
  customer: "In a student project, I interviewed small business users and turned their compliance questions into a plain-language guide.",
  craft: "I built an automated onboarding email journey and used completion feedback to improve each step.",
  global: "Working with classmates in three time zones taught me to adapt my communication for a global team.",
  ownership: "When our volunteer team missed registration deadlines, I took ownership of the schedule and checked each handoff.",
  process: "I replaced three conflicting event spreadsheets with one shared registration form and a clear update routine.",
  collaboration: "I brought the events and design volunteers together to agree on one registration process before launching it.",
  results: "After launching the shared form, I reviewed incomplete registrations and helped the team clarify the confusing fields.",
  manager: "I would ask my manager for clarification about the expected outcome.",
  research: "I would research the task independently before choosing an approach.",
  steps: "I would break the task into smaller steps and work through them one at a time.",
  test: "I would create a small test, get feedback, and then decide how to proceed.",
  replan: "When our venue became unavailable an hour before a workshop, I reorganized the room plan and moved registration outside.",
  communicate: "I explained what had changed, assigned new check-in roles, and kept attendees informed with clear signs.",
  prioritize: "I postponed nonessential setup so we could open on time with check-in and accessibility ready first.",
  backup: "I kept a printed attendee list and offline QR codes ready so check-in could continue when the venue Wi-Fi failed.",
};

const RESPONSE_CONTEXT: Record<number, readonly string[]> = {
  1: [
    "I study marketing and enjoy turning customer questions into clear, useful campaigns.",
    "My coursework and volunteer projects have focused on marketing operations and practical communication.",
    "I enjoy finding where a manual process creates confusion and making it simpler for the people using it.",
    "I am studying business with a focus on lifecycle marketing and thoughtful customer experiences.",
    "My favorite projects combine writing, organization, and learning how people respond to a campaign.",
  ],
  2: [
    "During a student volunteer project, I noticed that our registration process was causing missed handoffs.",
    "At a campus event, I saw that the team was working from conflicting registration information.",
    "While organizing a workshop, I noticed that unclear ownership was delaying simple registration tasks.",
    "In a student consultancy project, our registration workflow created avoidable follow-up questions.",
    "During a volunteer fundraiser, I found that our manual check-in process was slowing down the team.",
  ],
  4: [
    "An hour before a volunteer workshop, our planned room and registration desk became unavailable.",
    "Shortly before a campus event, the venue team asked us to move our check-in area.",
    "During a student fundraiser, an unexpected room change disrupted our original setup plan.",
    "Our volunteer workshop had to move outside just before attendees began arriving.",
    "A last-minute venue change forced our event team to rethink registration and guest directions.",
  ],
};

type DemoResponse = { candidateId: string; question: number; themes: ResponseThemeId[] };
const DEMO_RESPONSES: DemoResponse[] = NAMES.flatMap((_, index) => {
  const candidateNumber = index + 1;
  const candidateId = String(candidateNumber).padStart(3, "0");
  return [1, 2, 3, 4].map((question) => ({
    candidateId,
    question,
    themes: themeIdsForQuestion(question).filter((theme) => THEME_MEMBERS[theme].has(candidateNumber)),
  }));
});

function responseDistinctiveness(response: DemoResponse) {
  const cohortSize = DEMO_RESPONSES.filter((item) => item.question === response.question).length;
  return response.themes.reduce((total, theme) => {
    const count = DEMO_RESPONSES.filter((item) => item.question === response.question && item.themes.includes(theme)).length;
    return total + (count ? cohortSize / count : 0);
  }, 0);
}

/**
 * Deterministic demo evidence prioritization: prefer responses with more concrete,
 * question-relevant approaches, then approaches that are less common in this cohort.
 * This orders evidence for review; it does not score applicants or recommend hiring.
 */
export function selectSpotPickQuestion(candidateId: string) {
  const responses = DEMO_RESPONSES.filter((response) => response.candidateId === candidateId && response.themes.length > 0);
  const selected = responses.sort((a, b) => {
    if (a.themes.length !== b.themes.length) return b.themes.length - a.themes.length;
    const distinction = responseDistinctiveness(b) - responseDistinctiveness(a);
    return distinction || a.question - b.question;
  })[0];
  if (!selected) throw new Error(`No review-worthy demo response for candidate ${candidateId}`);
  return selected.question;
}

export function ratingForScore(overall: number) {
  if (overall >= 90) return 5;
  if (overall >= 80) return 4;
  if (overall >= 70) return 3;
  if (overall >= 60) return 2;
  return 1;
}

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
    rating: ratingForScore(overall),
    status: isMaya ? "Shortlisted" : n === 21 ? "New" : SEED_STATUSES[n % SEED_STATUSES.length] ?? "New",
    stage: isMaya ? "HM Review" : n === 21 ? "Screened" : STAGES[n % 5] ?? "Applied",
    tags: tagsFor(n),
    notes: "",
    noteHistory: isMaya ? [{ id: "note-014-seed", author: "JD", timestamp: "Nov 21, 2026 · 4:10 PM", text: "Q3 includes a small test and a feedback loop." }] : [],
    choiceQ: isMaya ? 2 : ((n + 1) % 4) + 1,
    suggestedQ: selectSpotPickQuestion(id),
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
  question: number;
  themes: ResponseThemeId[];
}

/** Fictional responses for all four questions. Overlapping themes need not sum to 40. */
export const QUESTION_THEME_RESPONSES: QuestionThemeResponse[] = DEMO_RESPONSES.flatMap((response) => {
  const candidate = SPOTLIGHT_SEED.find((item) => item.id === response.candidateId);
  return candidate ? [{ ...response, candidate }] : [];
});

export type ResponseCohort = Pick<SpotlightCandidate, "posting" | "cohort" | "questionVersion">;

export function comparisonResponsesFor(candidate: ResponseCohort, question: number) {
  return QUESTION_THEME_RESPONSES.filter((response) =>
    response.question === question
    && response.candidate.posting === candidate.posting
    && response.candidate.cohort === candidate.cohort
    && response.candidate.questionVersion === candidate.questionVersion
  );
}

export function responsesForTheme(theme: ResponseThemeId, question = THEME_QUESTION[theme], context?: ResponseCohort) {
  const responses = context ? comparisonResponsesFor(context, question) : QUESTION_THEME_RESPONSES.filter((response) => response.question === question);
  return responses.filter((response) => response.themes.includes(theme));
}

export function themeCount(theme: ResponseThemeId, question = THEME_QUESTION[theme], context?: ResponseCohort) {
  return responsesForTheme(theme, question, context).length;
}

export function themesForCandidate(candidateId: string, question: number) {
  return QUESTION_THEME_RESPONSES.find((response) => response.candidate.id === candidateId && response.question === question)?.themes ?? [];
}

/** Pick the most distinctive concrete approach in the candidate's selected response. */
export function spotPickThemeFor(candidateId: string): ResponseThemeId {
  const candidate = SPOTLIGHT_SEED.find((item) => item.id === candidateId);
  if (!candidate) throw new Error(`Unknown demo candidate ${candidateId}`);
  const themes = [...themesForCandidate(candidateId, candidate.suggestedQ)];
  const theme = themes.sort((a, b) => themeCount(a, candidate.suggestedQ, candidate) - themeCount(b, candidate.suggestedQ, candidate))[0];
  if (!theme) throw new Error(`Missing transcript-backed SpotPick theme for candidate ${candidateId}`);
  return theme;
}

export type GeoComplyQuality = "innovation" | "agility" | "collaboration" | "transparency";

/** Demo-only areas to investigate, grounded in each response's actual transcript theme. */
const THEME_QUALITIES: Record<ResponseThemeId, readonly GeoComplyQuality[]> = {
  purpose: ["transparency"],
  customer: ["collaboration", "transparency"],
  craft: ["innovation", "agility"],
  global: ["collaboration"],
  ownership: ["agility"],
  process: ["innovation", "transparency"],
  collaboration: ["collaboration"],
  results: ["agility", "transparency"],
  manager: ["collaboration"],
  research: ["agility"],
  steps: ["agility"],
  test: ["innovation", "agility"],
  replan: ["agility"],
  communicate: ["collaboration", "transparency"],
  prioritize: ["agility"],
  backup: ["agility"],
};

export function spotPickReasonFor(candidate: SpotlightCandidate) {
  const theme = spotPickThemeFor(candidate.id);
  const commonThemes = themeIdsForQuestion(candidate.suggestedQ)
    .filter((otherTheme) => otherTheme !== theme)
    .sort((a, b) => themeCount(b, candidate.suggestedQ, candidate) - themeCount(a, candidate.suggestedQ, candidate))
    .slice(0, 2);
  return {
    question: candidate.suggestedQ,
    theme,
    excerpt: THEME_EXCERPTS[theme],
    matchingApplicants: themeCount(theme, candidate.suggestedQ, candidate),
    cohortSize: comparisonResponsesFor(candidate, candidate.suggestedQ).length,
    commonThemes,
    qualities: THEME_QUALITIES[theme],
  };
}

export type TranscriptSegment = { time: number; text: string };

export function transcriptFor(candidateId: string, question: number): TranscriptSegment[] {
  const themes = themesForCandidate(candidateId, question);
  if (question === 3) return themes.map((theme, index) => ({ time: 1 + index * 4, text: THEME_EXCERPTS[theme] }));
  const contexts = RESPONSE_CONTEXT[question];
  if (!contexts) return [];
  const candidateNumber = Number(candidateId);
  const context = contexts[(candidateNumber - 1) % contexts.length] ?? contexts[0];
  return [
    ...(context ? [{ time: 1, text: context }] : []),
    ...themes.map((theme, index) => ({ time: 5 + index * 4, text: THEME_EXCERPTS[theme] })),
  ];
}

export function formatTimestamp(seconds: number) {
  return `00:${String(seconds).padStart(2, "0")}`;
}
