// import { deleteTokenFromStorage, getTokenFromStorage } from "@/utils/helpers";
// import axios from "axios";

const ENCRYPT_KEY = import.meta.env.VITE_ENCRYPT_KEY;

const toBase64 = (bytes) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes)));

const fromBase64 = (b64) =>
  Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

let cachedKey = null;
async function getCryptoKey() {
  if (cachedKey) return cachedKey;
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(ENCRYPT_KEY),
  );
  cachedKey = await crypto.subtle.importKey(
    "raw",
    hash,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"],
  );
  return cachedKey;
}

export async function encryptRequestPayload(payload) {
  const key = await getCryptoKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(payload));
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded,
  );
  return {
    iv: toBase64(iv),
    data: toBase64(cipherBuffer),
  };
}

export async function decryptResponsePayload(envelope) {
  const key = await getCryptoKey();
  const iv = fromBase64(envelope.iv);
  const cipherBytes = fromBase64(envelope.data);
  const tagBytes = fromBase64(envelope.tag);

  const combined = new Uint8Array(cipherBytes.length + tagBytes.length);
  combined.set(cipherBytes, 0);
  combined.set(tagBytes, cipherBytes.length);

  const plainBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    combined,
  );
  return JSON.parse(new TextDecoder().decode(plainBuffer));
}

export const shouldSkipEncryption = (config) => {
  if (!ENCRYPT_KEY) return true;
  if (config.data === undefined || config.data === null) return true;
  if (config.data instanceof FormData) return true;
  const url = config.url || "";
  if (/\/uploads(\/|$)|\/health(\?|$)/.test(url)) return true;
  return false;
};

// const instance = axios.create({
//   baseURL: import.meta.env.VITE_BASE_URL +"/api/v1",
// });

// instance.interceptors.request.use(
//   async (config) => {
//     const token = getTokenFromStorage();
//     config.headers.Authorization = `Bearer ${token}`;
//     if (!shouldSkipEncryption(config)) {
//       config.data = await encryptRequestPayload(config.data);
//     }
//     return config;
//   },
//   (err) => {
//     return Promise.reject(err);
//   },
// );

// instance.interceptors.response.use(
//   async (response) => {
//     if (response.data?.encrypted === true) {
//       response.data = await decryptResponsePayload(response.data);
//     }
//     return response;
//   },
//   async (err) => {
//     if (err.response?.data?.encrypted === true) {
//       try {
//         err.response.data = await decryptResponsePayload(err.response.data);
//       } catch (decryptErr) {
//         console.error("Failed to decrypt error response:", decryptErr);
//       }
//     }
//     if (err.response?.status === 401) {
//       deleteTokenFromStorage();

//       localStorage.removeItem("role");

//       window.location.href = "/";
//     }
//     return Promise.reject(err);
//   },
// );

// export default instance;
