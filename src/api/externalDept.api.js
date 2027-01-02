import instance from "@/lib/axios";

export const getExternalMasterData = (id, params = {}) => {
  return instance.get(`/external-grievances/master-data/${id}`, { params });
};

export const getExternalDistrictData = (id = "HEALTH") => {
  return instance.get(`/external-grievances/district-data/${id}`);
};

export const postCitizenExternalComplaint = async (body) => {
  return instance.post("/external-grievances/citizen", body);
};

export const getCitizenExternalMasterData = (id, params = {}) => {
  return instance.get(`/external-grievances/citizen/master-data/${id}`, {
    params,
  });
};

export const getCitizenExternalDistrictData = (id = "HEALTH") => {
  return instance.get(`/external-grievances/citizen/district-data/${id}`);
};

export const getCitizenExternalComplaints = async (params = {}) => {
  return instance.get("/external-grievances/citizen", { params });
};

export const getCitizenExternalComplaintsById = async (id) => {
  return instance.get(`/external-grievances/citizen/${id}`);
};
