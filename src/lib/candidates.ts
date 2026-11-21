export type Status = "New" | "Reviewed" | "Shortlisted" | "Rejected";
export const STATUSES: Status[] = ["New", "Reviewed", "Shortlisted", "Rejected"];
export const STAGES = ["Applied", "Screened", "Longlist", "HM Review", "1st Interview", "Offer"] as const;
export type Stage = (typeof STAGES)[number];
export const TAGS = [
  { name: "Integrity Flag", dot: "bg-destructive" },
  { name: "Needs Review", dot: "bg-warn" },
  { name: "ETP Pick", dot: "bg-warn" },
  { name: "HM Pick", dot: "bg-signal-choice" },
] as const;

export const QUESTIONS = [
  "Tell us about a project you're proud of. What was your role and what would you do differently?",
  "How has the way you use AI changed from when you first picked it up to now? Walk us through a real example.",
  "Describe a time you had to learn a new tool quickly under a deadline.",
  "If you joined G'intern tomorrow, what's one process you'd want to understand first, and why?",
  "Tell us about a time you disagreed with a teammate. How did you resolve it?",
];
const VIDEOS = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
];
export const videoFor = (i: number) => VIDEOS[i % VIDEOS.length] ?? VIDEOS[0]!;
export const DURATIONS = ["1:08", "1:59", "1:32", "1:47", "1:21"];

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  posting: string;
  stream: string;
  overall: number;
  cognitive: number;
  knowledge: number;
  date: string;
  rating: number;
  status: Status;
  stage: Stage;
  tags: string[];
  notes: string;
  choiceQ: number; // 1-based
  suggestedQ: number | null; // null = insufficient comparable responses
  integrity: string;
}

const base = {
  posting: "G'intern Special Projects – Summer 2026",
  stream: "Marketing Automation Intern",
  location: "Vancouver, BC",
  integrity: "No tab switches or copy/paste events detected.",
  notes: "",
};

export const SEED: Candidate[] = [
  { ...base, id: "a", name: "Maya Thornton", email: "maya.thornton@example.com", phone: "(604) 555-0142", overall: 94, cognitive: 88, knowledge: 100, date: "Jul 22, 2026", rating: 3, status: "Shortlisted", stage: "HM Review", tags: ["ETP Pick"], choiceQ: 1, suggestedQ: 4 },
  { ...base, id: "b", name: "Daniel Okafor", email: "d.okafor@example.com", phone: "(604) 555-0178", overall: 91, cognitive: 84, knowledge: 98, date: "Jul 21, 2026", rating: 0, status: "Reviewed", stage: "Longlist", tags: ["Needs Review"], choiceQ: 2, suggestedQ: 2 },
  { ...base, id: "c", name: "Priya Raman", email: "priya.r@example.com", phone: "(778) 555-0109", overall: 86, cognitive: 80, knowledge: 92, date: "Jul 20, 2026", rating: 0, status: "New", stage: "Screened", tags: [], choiceQ: 3, suggestedQ: null, stream: "Data Analytics Intern" },
  { ...base, id: "d", name: "Lucas Bergström", email: "lucas.b@example.com", phone: "(604) 555-0133", overall: 72, cognitive: 70, knowledge: 74, date: "Jul 18, 2026", rating: 2, status: "New", stage: "Applied", tags: ["Integrity Flag"], choiceQ: 5, suggestedQ: 2, integrity: "2 tab switches detected during cognitive test." },
  { ...base, id: "e", name: "Sofia Alvarez", email: "sofia.alvarez@example.com", phone: "(236) 555-0190", overall: 64, cognitive: 60, knowledge: 68, date: "Jul 17, 2026", rating: 1, status: "Rejected", stage: "Screened", tags: [], choiceQ: 4, suggestedQ: 1 },
];

export type Highlight = { q: number; choice: boolean; suggested: boolean };
/** Signal Discovery cards: merged when choice == suggestion, choice-only when no suggestion. */
export function getHighlights(c: Pick<Candidate, "choiceQ" | "suggestedQ">): Highlight[] {
  if (c.suggestedQ === null) return [{ q: c.choiceQ, choice: true, suggested: false }];
  if (c.suggestedQ === c.choiceQ) return [{ q: c.choiceQ, choice: true, suggested: true }];
  return [
    { q: c.choiceQ, choice: true, suggested: false },
    { q: c.suggestedQ, choice: false, suggested: true },
  ];
}
