import { createContext, useContext, useState, type ReactNode } from "react";
import { SEED, type Candidate } from "./candidates";

type Ctx = { candidates: Candidate[]; update: (id: string, patch: Partial<Candidate>) => void };
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [candidates, setC] = useState(SEED);
  const update = (id: string, patch: Partial<Candidate>) =>
    setC((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  return <StoreCtx.Provider value={{ candidates, update }}>{children}</StoreCtx.Provider>;
}
export function useStore() {
  const v = useContext(StoreCtx);
  if (!v) throw new Error("StoreProvider missing");
  return v;
}
