import {
  getCitizenComplaints,
  getCitizenComplaintById,
} from "@/api/citizenComplaint.api";
import {
  getComplainSources,
  getGrievenceNatures,
  getSubservices,
  getDemographics,
  getServices,
  getDepartments,
} from "@/api/global.api";
import { useQuery } from "@tanstack/react-query";

export const useGetDepartments = (keys = [], params = {}, enabled = true) => {
  return useQuery({
    queryKey: ["departments", ...keys],
    queryFn: () => getDepartments(params),
    enabled,
  });
};

export const useGetServices = (
  keys = [],
  params = {},
  enabled = true,
  otherOptions = {},
) => {
  return useQuery({
    queryKey: ["services", ...keys],
    queryFn: () => getServices(params),
    enabled,
    ...otherOptions,
  });
};

export const useGetGrievenceNatures = (
  keys = [],
  params = {},
  enabled = true,
) => {
  return useQuery({
    queryKey: ["grievance-nature", ...keys],
    queryFn: () => getGrievenceNatures(params),
    enabled,
  });
};

export const useGetSubservices = (keys = [], params = {}, enabled = true) => {
  return useQuery({
    queryKey: ["sub-services", ...keys],
    queryFn: () => getSubservices(params),
    enabled,
  });
};

export const useGetComplaints = (keys = [], params = {}, enabled = true) => {
  return useQuery({
    queryKey: ["grievance", ...keys],
    queryFn: () => getCitizenComplaints(params),
    enabled,
  });
};

export const useGetComplaintById = (
  keys = [],
  params = {},
  enabled = true,
) => {
  return useQuery({
    queryKey: ["grievance", params?._id, ...keys],
    queryFn: () => getCitizenComplaintById(params),
    enabled,
  });
};

export const useGetComplaintSources = (
  keys = [],
  params = {},
  enabled = true,
) => {
  return useQuery({
    queryKey: ["complain-sources", ...keys],
    queryFn: () => getComplainSources(params),
    enabled,
  });
};

export const useGetDemographics = (keys = [], params = {}, enabled = true) => {
  return useQuery({
    queryKey: ["demography", ...keys],
    queryFn: () => getDemographics(params),
    enabled,
  });
};
