import instance from "@/lib/axios";

export const getSystemHealth = (params) => {
  return instance.get("/health", { params });
};

export const getMonitoringChecks = (params) => {
  return instance.get("/checks/monitoring", { params });
};

export const getCallVolumeTraffic = (params) => {
  return instance.get("/operational-dashboard/call-volume-traffic", { params });
};

export const getGrievanceManagement = (params) => {
  return instance.get("/operational-dashboard/grievance-management", {
    params,
  });
};

export const getCitizenInteraction = (params) => {
  return instance.get("/operational-dashboard/citizen-interaction", {
    params,
  });
};

export const getSlaPerformance = (params) => {
  return instance.get("/operational-dashboard/sla-performance", { params });
};

export const getPerformanceDashboard = (params) => {
  return instance.get("/operational-dashboard/performance-dashboard", {
    params,
  });
};

export const getPerformanceDashboardServices = (params) => {
  return instance.get("/operational-dashboard/service-wise-count", {
    params,
  });
};



