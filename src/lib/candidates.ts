export type Status = "New" | "Reviewed" | "Shortlisted" | "Rejected";
export const STATUSES: Status[] = ["New", "Reviewed", "Shortlisted", "Rejected"];
export const STAGES = ["Applied", "Screened", "Longlist", "HM Review", "1st Interview", "Offer"] as const;
export type Stage = (typeof STAGES)[number];
