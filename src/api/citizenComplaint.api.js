import instance from "@/lib/axios";

export const getCitizenComplaints = (params = {}) => {
  return instance.get("/grievances/citizen", { params });
};

export const getCitizenComplaintById = (params = {}) => {
  return instance.get(`/grievances/citizen/${params?._id}`, { params });
};

export const postCitizenComplaints = (data, params = {}) => {
  return instance.post("/grievances/citizen", data, { params });
};

export const postCitizenComplaintFeedback = ({ id, data }) => {
  return instance.post(`/grievances/citizen/${id}/feedback`, data);
};

export const reopenCitizenComplaint = ({ id, data }) => {
  return instance.post(`/grievances/citizen/${id}/reopen`, data);
};

export const resolveCitizenComplaint = ({ id, data }) => {
  return instance
    .post(`/grievances/citizen/${id}/resolve`, data || {})
    .catch((err) => {
      if (err?.response?.status === 404) {
        return instance.post(`/grievance/citizen/${id}/resolve`, data || {});
      }
      throw err;
    });
};

export const getPublicComplaintStatus = ({ complaintId, params }) => {
  return instance.get(`/grievances/citizen/public/status/${complaintId}`, {
    params,
  });
};
