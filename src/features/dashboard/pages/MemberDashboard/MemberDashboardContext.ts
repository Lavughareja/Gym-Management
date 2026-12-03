import { createContext, useContext } from "react";
import type { useMemberDashboard } from "./useMemberDashboard";

export type MemberDashboardState = ReturnType<typeof useMemberDashboard>;

export const MemberDashboardContext = createContext<MemberDashboardState | null>(null);

export function useMemberDashboardContext(): MemberDashboardState {
  const ctx = useContext(MemberDashboardContext);
  if (!ctx) throw new Error("useMemberDashboardContext must be used inside <MemberDashboard>");
  return ctx;
}
