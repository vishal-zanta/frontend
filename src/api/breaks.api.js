import instance from "../lib/axios";

export const getBreakStatus = async () => {
  return instance.get("/breaks/status");
};

export const getBreakReasons = async () => {
  return instance.get("/breaks/reasons");
};

export const postStartBreak = async (body) => {
  return instance.post("/breaks/start", body);
};

export const postStopBreak = async () => {
  return instance.post("/breaks/stop");
};

export const getMyBreaks = async (params = {}) => {
  return instance.get("/breaks/my-breaks", { params });
};

export const postToggleBreak = async () => {
  return instance.post("/breaks/toggle");
};

export const getUserBreaks = async (id, params = {}) => {
  return instance.get(`/breaks/user/${id}`, { params });
};

export const postPulse = async (body) => {
  return instance.post("/activity/pulse", body);
};
