import type { Status } from "./candidates";
import type { SpotlightCandidate } from "./spotlight";

export type SpotlightSort = "score" | "name" | "date";
export type SpotlightFilters = {
  search: string;
  rating: number;
  status: "All" | Status;
  role: string;
  tag: string;
};

export const SPOTLIGHT_BASE_TAGS = ["Integrity Flag", "Needs Review", "ETP Pick", "HM Pick"] as const;

export function filterSpotlightCandidates(candidates: SpotlightCandidate[], filters: SpotlightFilters) {
  const query = filters.search.trim().toLowerCase();
  return candidates.filter((candidate) => {
    if (query && ![candidate.id, candidate.name, candidate.email, candidate.posting, candidate.stream, ...candidate.tags].join(" ").toLowerCase().includes(query)) return false;
    if (filters.rating && candidate.rating < filters.rating) return false;
    if (filters.status !== "All" && candidate.status !== filters.status) return false;
    if (filters.role !== "All" && candidate.stream !== filters.role) return false;
    if (filters.tag !== "All" && !candidate.tags.includes(filters.tag)) return false;
    return true;
  });
}

export function sortSpotlightCandidates(candidates: SpotlightCandidate[], sort: SpotlightSort) {
  return [...candidates].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "date") return new Date(b.date).getTime() - new Date(a.date).getTime() || a.id.localeCompare(b.id);
    return b.overall - a.overall || a.id.localeCompare(b.id);
  });
}

export function spotlightDashboardStats(candidates: SpotlightCandidate[]) {
  return {
    total: candidates.length,
    average: candidates.length ? Math.round(candidates.reduce((sum, candidate) => sum + candidate.overall, 0) / candidates.length) : 0,
    shortlisted: candidates.filter((candidate) => candidate.status === "Shortlisted").length,
    highScores: candidates.filter((candidate) => candidate.overall >= 70).length,
  };
}

export function availableSpotlightTags(candidates: SpotlightCandidate[], customTags: string[]) {
  return [...new Set([...SPOTLIGHT_BASE_TAGS, ...customTags, ...candidates.flatMap((candidate) => candidate.tags)])];
}

export function spotlightTagCounts(candidates: SpotlightCandidate[], tags: string[]) {
  return Object.fromEntries(tags.map((tag) => [tag, candidates.filter((candidate) => candidate.tags.includes(tag)).length]));
}

/** Quick Review follows the visible queue and prioritizes the first unreviewed, non-rejected applicant. */
export function quickReviewCandidate(queue: SpotlightCandidate[]) {
  return queue.find((candidate) => candidate.status === "New") ?? queue.find((candidate) => candidate.status !== "Rejected") ?? null;
}
