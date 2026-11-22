import { createContext, useContext, useState, type ReactNode } from "react";
import type { Stage, Status } from "./candidates";
import { SPOTLIGHT_SEED, type SpotlightCandidate } from "./spotlight";

type SpotlightStoreValue = {
  candidates: SpotlightCandidate[];
  customTags: string[];
  updateCandidate: (id: string, patch: Partial<SpotlightCandidate>) => void;
  setCandidateStage: (id: string, stage: Stage) => void;
  setCandidateStatus: (id: string, status: Status) => void;
  addCustomTag: (tag: string) => void;
  deleteCandidate: (id: string) => void;
  resetDemo: () => void;
};

const SpotlightStore = createContext<SpotlightStoreValue | null>(null);

function freshSeed() {
  return SPOTLIGHT_SEED.map((candidate) => ({
    ...candidate,
    tags: [...candidate.tags],
    noteHistory: [...candidate.noteHistory],
    feedback: [...candidate.feedback],
  }));
}

export function SpotlightStoreProvider({ children }: { children: ReactNode }) {
  const [candidates, setCandidates] = useState(freshSeed);
  const [customTags, setCustomTags] = useState<string[]>([]);
  const updateCandidate = (id: string, patch: Partial<SpotlightCandidate>) => {
    setCandidates((current) => current.map((candidate) => candidate.id === id ? { ...candidate, ...patch } : candidate));
  };
  const setCandidateStage = (id: string, stage: Stage) => updateCandidate(id, { stage });
  const setCandidateStatus = (id: string, status: Status) => updateCandidate(id, { status });
  const addCustomTag = (tag: string) => {
    const value = tag.trim();
    if (!value) return;
    setCustomTags((current) => current.some((item) => item.toLowerCase() === value.toLowerCase()) ? current : [...current, value]);
  };
  const deleteCandidate = (id: string) => setCandidates((current) => current.filter((candidate) => candidate.id !== id));
  const resetDemo = () => {
    setCandidates(freshSeed());
    setCustomTags([]);
  };
  return <SpotlightStore.Provider value={{ candidates, customTags, updateCandidate, setCandidateStage, setCandidateStatus, addCustomTag, deleteCandidate, resetDemo }}>{children}</SpotlightStore.Provider>;
}

export function useSpotlightStore() {
  const value = useContext(SpotlightStore);
  if (!value) throw new Error("SpotlightStoreProvider missing");
  return value;
}
