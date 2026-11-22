import { createContext, useContext, useState, type ReactNode } from "react";
import { SPOTLIGHT_SEED, type SpotlightCandidate } from "./spotlight";

type SpotlightStoreValue = {
  candidates: SpotlightCandidate[];
  updateCandidate: (id: string, patch: Partial<SpotlightCandidate>) => void;
  resetDemo: () => void;
};

const SpotlightStore = createContext<SpotlightStoreValue | null>(null);

export function SpotlightStoreProvider({ children }: { children: ReactNode }) {
  const [candidates, setCandidates] = useState(SPOTLIGHT_SEED);
  const updateCandidate = (id: string, patch: Partial<SpotlightCandidate>) => {
    setCandidates((current) => current.map((candidate) => candidate.id === id ? { ...candidate, ...patch } : candidate));
  };
  const resetDemo = () => setCandidates(SPOTLIGHT_SEED);
  return <SpotlightStore.Provider value={{ candidates, updateCandidate, resetDemo }}>{children}</SpotlightStore.Provider>;
}

export function useSpotlightStore() {
  const value = useContext(SpotlightStore);
  if (!value) throw new Error("SpotlightStoreProvider missing");
  return value;
}
