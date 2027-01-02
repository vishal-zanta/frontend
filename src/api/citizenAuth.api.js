import instance from "../lib/axios";

export const postCitizenLogin = async (credentials) => {
  return instance.post("/citizen/login", credentials);
};

export const getCitizenProfile = async () => {
  return instance.get("/citizen/profile");
};

export const getCaptcha = async () => {
  return instance.get("/captcha");
};

export const sendCitizenOtp = async (body) => {
  return instance.post("/citizen/send-otp", body);
};

export const updateCitizenProfile = async (body) => {
  return instance.put("/citizen/profile", body);
};
