import { useQuery } from "@tanstack/react-query";
import {
  getSystemHealth,
  getMonitoringChecks,
  getCallVolumeTraffic,
  getGrievanceManagement,
  getCitizenInteraction,
  getSlaPerformance,
  getPerformanceDashboard,
  getPerformanceDashboardServices,
} from "./api";
import { QUERY_KEYS } from "@/utils/constants";

export const useGetSystemHealth = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SYSTEM_HEALTH, params],
    queryFn: () => getSystemHealth(params),
   
    ...options,
  });
};

export const useGetMonitoringChecks = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["monitoring-checks", params],
    queryFn: () => getMonitoringChecks(params),
    ...options,
  });
};

export const useGetCallVolumeTraffic = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["call-volume-traffic", params],
    queryFn: () => getCallVolumeTraffic(params),
    ...options,
  });
};

export const useGetGrievanceManagement = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["grievance-management", params],
    queryFn: () => getGrievanceManagement(params),
    ...options,
  });
};

export const useGetCitizenInteraction = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["citizen-interaction", params],
    queryFn: () => getCitizenInteraction(params),
    ...options,
  });
};

export const useGetSlaPerformance = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["sla-performance", params],
    queryFn: () => getSlaPerformance(params),
    ...options,
  });
};

export const useGetPerformanceDashboard = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ["performance-dashboard", params],
    queryFn: () => getPerformanceDashboard(params),
    ...options,
  });
};

export const useGetPerformanceDashboardServices = (
  params = {},
  options = {},
) => {
  return useQuery({
    queryKey: ["performance-dashboard-services", params],
    queryFn: () => getPerformanceDashboardServices(params),
    ...options,
  });
};
