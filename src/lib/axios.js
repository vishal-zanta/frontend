import { deleteTokenFromStorage, getTokenFromStorage } from "@/utils/helpers";
import axios from "axios";
import {
  encryptRequestPayload,
  decryptResponsePayload,
  shouldSkipEncryption,
} from "./axios-helpers";

const instance = axios.create({
  baseURL:
    String(import.meta.env.VITE_BASE_URL || "").replace(/\/?api\/v1\/?$/, "") +
    "/api/v1",
});

const isCitizenRequest = (url = "") => {
  return (
    url.startsWith("/citizen") ||
    url.startsWith("/grievances/citizen") ||
    url.startsWith("/external-grievances/citizen")
  );
};

const isCitizenPortalPath = () => {
  if (typeof window === "undefined") return false;
  const p = window.location.pathname;
  return p === "/login" || p.startsWith("/citizen") || p === "/complaint";
};

export const getCitizenTokenFromStorage = () => {
  return (
    sessionStorage.getItem("citizentoken") ||
    localStorage.getItem("citizentoken")
  );
};

export const setCitizenTokenToStorage = (token) => {
  if (!token) return;
  localStorage.setItem("citizentoken", token);
  sessionStorage.setItem("citizentoken", token);
};

export const deleteCitizenTokenFromStorage = () => {
  localStorage.removeItem("citizentoken");
  sessionStorage.removeItem("citizentoken");
};

instance.interceptors.request.use(
  async (config) => {
    const citizenReq =
      isCitizenRequest(config.url || "") || isCitizenPortalPath();
    const token = citizenReq
      ? getCitizenTokenFromStorage() || getTokenFromStorage()
      : getTokenFromStorage() || getCitizenTokenFromStorage();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (!shouldSkipEncryption(config)) {
      config.data = await encryptRequestPayload(config.data);
    }
    return config;
  },
  (err) => {
    return Promise.reject(err);
  },
);

instance.interceptors.response.use(
  async (response) => {
    if (response.data?.encrypted === true) {
      response.data = await decryptResponsePayload(response.data);
    }
    return response;
  },
  async (err) => {
    if (err.response?.data?.encrypted === true) {
      try {
        err.response.data = await decryptResponsePayload(err.response.data);
      } catch (decryptErr) {
        console.error("Failed to decrypt error response:", decryptErr);
      }
    }
    if (err.response?.status === 401) {
      const reqUrl = err.config?.url || "";
      if (isCitizenRequest(reqUrl) || isCitizenPortalPath()) {
        deleteCitizenTokenFromStorage();
        if (
          typeof window !== "undefined" &&
          window.location.pathname.startsWith("/citizen")
        ) {
          window.location.href = "/login";
        }
      } else {
        deleteTokenFromStorage();
        localStorage.removeItem("role");
        if (
          typeof window !== "undefined" &&
          !["/", "/login", "/staff-login", "/complaint"].includes(
            window.location.pathname,
          )
        ) {
          window.location.href = "/staff-login";
        }
      }
    }
    return Promise.reject(err);
  },
);

export default instance;
