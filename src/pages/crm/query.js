import { useQuery } from "@tanstack/react-query";
import { getAgentLiveStatus } from "@/api/calling.api";
import {
  getCCEDashboardAnalytics,
  getCCETracking,
  getCallsScorecard,
  getSupervisorTeam,
} from "./api";

export const useGetCCEDashboardData = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["cce-dashboard-analytics", params],
    queryFn: () => getCCEDashboardAnalytics(params),
    ...options,
  });
};

export const useGetCCETracking = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["cce-tracking", params],
    queryFn: () => getCCETracking(params),
   refetchInterval: 10 *1000,
    ...options,
  });
};

export const useGetCallsScorecard = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["calls-scorecard", params],
    queryFn: () => getCallsScorecard(params),
    ...options,
  });
};

export const useGetSupervisorTeam = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["supervisor-team", params],
    queryFn: () => getSupervisorTeam(params),
    ...options,
  });
};

export const useGetAgentLiveStatus = (agentId, options = {}) => {
  return useQuery({
    queryKey: ["agent-live-status", agentId],
    queryFn: () => getAgentLiveStatus(agentId),
    enabled: Boolean(agentId),
    ...options,
  });
};

