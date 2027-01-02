import { sidebarSections } from "@/components/Sidebar";
import moment from "moment";
import { toast } from "sonner";
import { IMG_BASE_URL } from "./constants";

export const getSuccessToast = (description) => {
  toast.success(description);
};

export const getErrorToast = (err) => {
  const message =
    err?.response?.data?.message ||
    err?.message ||
    (typeof err === "string" ? err : "Something went wrong!");
  toast.error(message);
};

export const getWarningToast = (description) => {
  toast.warning(description);
};

export const getInfoToast = (description) => {
  toast.info(description);
};

export function isValidNumber(value, min, max) {
  // Empty string is considered valid
  if (value === "") return true;

  const num = Number(value);

  // Not a valid number
  if (Number.isNaN(num)) return false;

  // Check minimum if provided
  if (min !== undefined && num < min) return false;

  // Check maximum if provided
  if (max !== undefined && num > max) return false;

  return true;
}

export const isAlpha = (value) => {
  // empty value is valid
  if (value === "") return true;

  // only English letters, Hindi (Devanagari) letters, and spaces
  if (!/^[A-Za-z\p{Script=Devanagari} ]*$/u.test(value)) return false;

  // must contain at least one English or Hindi letter
  if (!/[A-Za-z\p{Script=Devanagari}]/u.test(value)) return false;

  // no more than 2 trailing spaces allowed
  const trailingSpaces = value.match(/ *$/)?.[0].length ?? 0;
  if (trailingSpaces > 2) return false;

  return true;
};

export const formatTime = (iso) => {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
};

export const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return "Today";
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
    return d.toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return "";
  }
};

export const fileSize = (bytes) => {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
};

export const getTrendProps = (current, previous, reverseColor = false, t, period = "weekly") => {
  if (
    previous === undefined ||
    previous === null ||
    current === undefined ||
    current === null
  ) {
    return { trend: undefined, trendValue: undefined };
  }

  const periodMap = {
    daily: { en: "vs yesterday", hi: "कल की तुलना में" },
    day: { en: "vs yesterday", hi: "कल की तुलना में" },
    weekly: { en: "vs last week", hi: "पिछले सप्ताह की तुलना में" },
    week: { en: "vs last week", hi: "पिछले सप्ताह की तुलना में" },
    monthly: { en: "vs last month", hi: "पिछले महीने की तुलना में" },
    month: { en: "vs last month", hi: "पिछले महीने की तुलना में" },
    yearly: { en: "vs last year", hi: "पिछले वर्ष की तुलना में" },
    year: { en: "vs last year", hi: "पिछले वर्ष की तुलना में" },
  };

  const periodConfig = periodMap[period] || periodMap.weekly;
  const vsText = t ? t(periodConfig.en, periodConfig.hi) : periodConfig.en;

  if (previous === 0) {
    if (current > 0) {
      // Growth from zero (good if normal, bad if reversed)
      const isUp = !reverseColor;
      return {
        trend: isUp ? "up" : "down",
        trendValue: `+${current} ${vsText}`,
      };
    }
    return { trend: "neutral", trendValue: `0% ${vsText}` };
  }

  const diff = current - previous;
  const pct = (diff / previous) * 100;

  if (diff > 0) {
    // Increase: green for normal, red for reversed (e.g. SLA Breached/Escalated)
    const isUp = !reverseColor;
    return {
      trend: isUp ? "up" : "down",
      trendValue: `+${pct.toFixed(0)}% ${vsText}`,
    };
  } else if (diff < 0) {
    // Decrease: red for normal, green for reversed
    const isDown = !reverseColor;
    return {
      trend: isDown ? "down" : "up",
      trendValue: `${pct.toFixed(0)}% ${vsText}`,
    };
  }

  return { trend: "neutral", trendValue: `0% ${vsText}` };
};


export const checkPermissionManual = (validPermissions, permission) => {
  const IGNORE_ALL = ["MY_COMPLAINT", "FIELD_VISIT", "OFFICER_DASHBOARD"];
  const isIgnoreAll = [...(permission || [])].some((p) => IGNORE_ALL.includes(p));
  // console.log({validPermissions, IGNORE_ALL, isIgnoreAll});

  if (validPermissions.includes("ALL") && !isIgnoreAll)
    return true;
  if (!permission) return false;
  if (Array.isArray(permission)) {
    return permission.some((p) => validPermissions.includes(p));
  }
  return validPermissions.includes(permission);
}




/**
 * Recursively walks a react-hook-form errors object (which may be deeply nested)
 * and returns the DOM element for the first leaf error found.
 *
 * A "leaf" error is an object that has a `message` string property (i.e. an
 * actual FieldError), as opposed to a nested error group.
 *
 * @param {object} errors - The `formState.errors` object (or a sub-tree of it).
 * @param {string} [prefix] - Dot-path prefix built up during recursion.
 * @returns {{ el: Element|null, path: string|null }}
 */
export const getFirstErrorEl = (errors, prefix = "") => {

  if (!errors || typeof errors !== "object") return { el: null, path: null };

  for (const key of Object.keys(errors)) {
    const node = errors[key];
    const path = prefix ? `${prefix}.${key}` : key;

    if (!node || typeof node !== "object") continue;

    // A FieldError leaf has a `message` string.
    if (typeof node.message === "string") {
      // Try querying by name attribute first (covers inputs rendered with that name),
      // then fall back to getElementById for react-select inputs (inputId === name).
      const el =
        document.querySelector(`[name="${path}"]`) ??
        document.getElementById(path) ??
        // react-select sets inputId; also try the last segment for flat ids.
        document.getElementById(key);
      return { el, path };
    }

    // Nested error group - recurse.
    const result = getFirstErrorEl(node, path);
    if (result.path !== null) return result;
  }

  return { el: null, path: null };
};

export const focusErrorElement = (methods, err = null) => {
  let errors = err ? err : methods.formState.errors;
  if (!Object.keys(errors).length) return;

  const { el, path } = getFirstErrorEl(errors);
  // console.log({el, path, errors});
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });

  }
  if (path) {
    // setFocus expects the registered field name (dot-path for nested fields)
    try { methods.setFocus(path); } catch (_) { }
  }
}

/**
 * Extracts standard English and Hindi name labels from a string or populated object.
 * Handles demographic address models (name_en, name_local), services/departments (title, titleHindi),
 * standard labels (name, nameHindi), etc.
 */
export const getEntityName = (item) => {
  if (!item) return { name: "", nameHindi: "" };
  if (typeof item === "string") {
    return { name: item, nameHindi: item };
  }
  if (typeof item === "object") {
    const name =
      item.name_en ||
      item.title ||
      item.name ||
      item.title_en ||
      item.label ||
      item.designationLabel ||
      "";
    const nameHindi =
      item.name_local ||
      item.titleHindi ||
      item.nameHindi ||
      item.name_hi ||
      item.title_hi ||
      item.labelHindi ||
      name;

    return { name, nameHindi };
  }
  return { name: String(item), nameHindi: String(item) };
};

/**
 * Returns the localized label for a string or populated entity using the translation function `t`.
 */
export const getEntityLabel = (item, t) => {
  if (!item) return "";
  const { name, nameHindi } = getEntityName(item);
  if (t) {
    return t(name, nameHindi || name) || name || nameHindi || "";
  }
  return name || nameHindi || "";
};

export const getRouteAfterLogin = (permissions = []) => {
  const allPaths = sidebarSections.map((s) => s.items).flat();
  let path = null;
  for (let i = 0; i < allPaths.length; i++) {
    if (checkPermissionManual(permissions, allPaths[i]?.permissions)) {
      path = allPaths[i];
      break;
    }
  }

  return path?.path || null;
};




export const setTokenToStorage = (token) => {
  // let uuid = sessionStorage.getItem("uuid") ;
  // if(!uuid){
  //   uuid= crypto.randomUUID();
  //   sessionStorage.setItem("uuid", uuid);
  // }
  // if(token){
  //   localStorage.setItem(`usertoken-${uuid}`, token);
  // }
  sessionStorage.setItem("usertoken", token);
  // localStorage.setItem("usertoken-latest", token);

}

export const getTokenFromStorage = () => {
  // let uuid = sessionStorage.getItem("uuid") ;

  // if(!uuid) return null;

  // return localStorage.getItem(`usertoken-${uuid}`);
  return sessionStorage.getItem("usertoken")
  // || localStorage.getItem("usertoken-latest");
}

export const deleteTokenFromStorage = () => {
  // let uuid = sessionStorage.getItem("uuid") ;

  // if(!uuid) return;

  // localStorage.removeItem(`usertoken-${uuid}`);
  // const token = sessionStorage.getItem("usertoken");
  // const recentToken = localStorage.setItem("usertoken-latest");


  sessionStorage.removeItem("usertoken");

  // token === recentToken && localStorage.setItem("usertoken-latest");
}



export function getDateInfo({ period, dateRange } = {}) {
  let start;
  let end;

  switch (period) {
    case "custom": {
      if (!dateRange?.from || !dateRange?.to) {
        throw new Error("dateRange.from and dateRange.to are required for custom period");
      }
      // moment() accepts both Date objects and ISO strings
      start = moment(dateRange.from).startOf("day");
      end = moment(dateRange.to).endOf("day");
      break;
    }

    case "today":
      start = moment().startOf("day");
      end = moment().endOf("day");
      break;

    case "weekly":
      // isoWeek = Monday to Sunday (use "week" for Sunday to Saturday)
      start = moment().startOf("isoWeek");
      end = moment().endOf("isoWeek");
      break;

    case "monthly":
      start = moment().startOf("month");
      end = moment().endOf("month");
      break;

    case "yearly":
      start=  moment().startOf("year");
      end= moment().endOf("year");
      break;



    default:
      throw new Error(`Unknown period: ${period}`);
  }

  return {
    period,
    startDate: start.toDate(),         // Date
    endDate: end.toDate(),             // Date
    fromDate: start.toISOString(),     // ISO (UTC) string
    toDate: end.toISOString(),         // ISO (UTC) string
    fromDateStr: start.format("YYYY-MM-DD"),
    toDateStr: end.format("YYYY-MM-DD"),
    totalDays: end.diff(start, "days") + 1,
  };
}

export const formatUnderscoreText = (text = "") => {
  if (!text) {
    return "";
  }
  return text.replace(/_/g, " ");
};

/**
 * Masks the first 6 digits of a 10-digit phone number with '*' and shows only the last 4 digits.
 * Preserves placeholders such as "", "N/A", or "-".
 */
export const maskPhoneNumber = (phone) => {
  if (phone === null || phone === undefined) return "";
  const str = String(phone).trim();
  if (!str || str === "N/A" || str === "-") return str;

  const digits = str.replace(/\D/g, "");
  if (digits.length >= 10) {
    return `******${digits.slice(-4)}`;
  }
  if (digits.length > 4) {
    return `${"*".repeat(digits.length - 4)}${digits.slice(-4)}`;
  }
  return str;
};

/**
 * Masks a display string only if it represents a phone number (e.g. caller name fallback).
 */
export const maskIfPhoneNumber = (value) => {
  if (value === null || value === undefined) return "";
  const str = String(value).trim();
  if (!str) return "";
  if (/[A-Za-z\p{Script=Devanagari}]/u.test(str)) return value;
  const digits = str.replace(/\D/g, "");
  return digits.length >= 7 ? maskPhoneNumber(str) : value;
};

export const getImageUrl = (url) => {
  if (!url) return "";
  const combined = IMG_BASE_URL + url;
  return combined.replace(/([^:]\/)\/+/g, "$1");
};

export const formatComplaintNumber = (rawInput, prevValue = "") => {
  if (!rawInput) return "";
  const cleaned = rawInput.trim().replace(/^BR[\s\-_]*/i, "");
  const digits = cleaned.replace(/\D/g, "");
  if (!digits) return "";
  const cappedDigits = digits.slice(0, 14);
  if (cappedDigits.length < 4) return cappedDigits;
  if (cappedDigits.length === 4) {
    const prevDigits = prevValue.replace(/\D/g, "");
    const isDeleting =
      prevValue.endsWith("-") &&
      cleaned === cappedDigits &&
      prevDigits.length === 4;
    if (!isDeleting) return `${cappedDigits}-`;
    return cappedDigits;
  }
  return `${cappedDigits.slice(0, 4)}-${cappedDigits.slice(4)}`;
};