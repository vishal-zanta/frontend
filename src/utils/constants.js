import {
  CheckCircle2,
  XCircle,
  Pause,
  RotateCcw,
  Lock,
  Check,
  Clock,
  AlertTriangle,
  AlertCircle,
} from "lucide-react";

// export const CITIZEN_URL = import.meta.env.VITE_CITIZEN_URL || "https://citizen.lumirex.tech/";
// export const OFFICER_URL = "https://portal.lumirex.tech/";


export const ADMIN_ROLES = ["Admin"];
export const CCE_ONLY_ROLES = ["Call Centre Executive"];
export const CCS_ONLY_ROLES = ["Call Centre Supervisor"]
export const CCE_ROLES = [...CCE_ONLY_ROLES, ...CCS_ONLY_ROLES];

// export const ADMIN_LEVEL = ["Admin"];
// export const CCE_LEVEL = ["CCE", "Supervisor"];

export const USER_ROLES_EXECULDED = [...ADMIN_ROLES, ...CCE_ROLES];

export const LANGUAGES = [
  { label: "English", value: "English", labelSmall: "En" },
  { label: "हिन्दी", value: "Hindi", labelSmall: "हि" },
];

export const MAX_LIMIT = 200;
export const QUERY_KEYS = {
  ROLES: "roles",
  SERVICES: "services",
  SUBSERVICES: "subservices",
  COMPLAINT_SOURCES: "complaint-sources",
  DEMOGRAPHY: "demography",
  DISTRICTS: "districts",
  ULBS: "ulbs",
  USERS: "users",
  OFFICER_TAGGINGS: "officer-taggings",
  SLA_CONFIGS: "sla-configs",
  WORKFLOW_LEVELS: "workflow-levels",
  OPTIONS: "options",
  OPTION_TYPES: "option-types",
  COMPLAINTS_OFFICER: "complaints-officer",
  COMPLAINT_DETAIL: "complaint-detail",
  COMPLAINT_DETAIL_OFFICER: "complaint-detail-officer",

  COMPLAINTS_ALL: "complaints-all",
  COMPLAINT_ANALYTICS_SUMMARY: "complaint-analytics-summary",
  CHATS_INFINTE: "chats-infinite",
  QUERY_KEY_OFIICER_DASHBOARD: "officer-dashboard",
  QUERY_KEY_OFFICER_DASHBOARD: "officer-dashboard",
  MIS_REPORTS: "mis-reports",
  MIS_STATS: "mis-stats",
  SHIFTS: "shifts",
  SYSTEM_HEALTH: "system-health",
  DEPARTMENTS: "departments",
  SKILLS: "skills",
  CONFIG: "config",
  NOTIFICATIONS: "notifications",
  FIELD_VISITS: "field-visits",
  VISIT_STATS: "visit-stats",
  API_KEYS: "api-keys",
  EXTERNAL_COMPLAINTS: "external-complaints",
  INMAILS: "inmails",
  INMAIL_STATS: "inmail-stats",
  EMAILS: "emails",
};

export const PREFERRED_LANGUAGE_OPTIONS = [
  { value: "English", label: "English" },
  { value: "Hindi", label: "हिन्दी (Hindi)" },
];

export const IMG_BASE_URL = String(import.meta.env.VITE_BASE_URL || "").replace(
  /\/?api\/v1\/?$/,
  "",
);

export const feedbackStatus = ["CLOSED"];

export const STATUS_ACTIONS = [
  {
    label: "Mark Resolved",
    labelHindi: "समाधान चिह्नित करें",
    value: "RESOLVED",
    icon: CheckCircle2,
    color: "bg-emerald-600 hover:bg-emerald-700",
    badgeLabel: "Resolved",
    badgeLabelHindi: "समाधान हो गया",
    badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    isRemark: true,
    disabled: ["RESOLVED", "IN_PROGRESS", "OPEN", "REOPENED"],
    roleHidden: null,
    roleAllowed: CCE_ROLES,
    // requireFieldVisit: true,
    requireFeedback: true,
  },
  {
    label: "Closed",
    labelHindi: "निष्पादित",
    value: "CLOSED",
    icon: XCircle,
    color: "bg-red-600 hover:bg-red-700",
    badgeLabel: "Closed",
    badgeLabelHindi: "निष्पादित",
    badgeClass: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
    isRemark: true,
    disabled: ["RESOLVED", "CLOSED"],
    roleHidden: CCE_ROLES,
    requireFieldVisit: true,
  },
  {
    label: "In Progress",
    labelHindi: "प्रगति पर",
    value: "IN_PROGRESS",
    icon: Pause,
    color: "bg-amber-600 hover:bg-amber-700",
    badgeLabel: "In Progress",
    badgeLabelHindi: "प्रगति पर",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    disabled: ["RESOLVED", "CLOSED"],
    roleHidden: CCE_ROLES,
  },
  {
    label: "Reopen",
    labelHindi: "पुनः खोलें",
    value: "REOPENED",
    icon: RotateCcw,
    color: "bg-yellow-600 hover:bg-yellow-700",
    badgeLabel: "Reopened",
    badgeLabelHindi: "पुनः खोला गया",
    badgeClass: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
    isRemark: true,
    disabled: ["REOPENED", "OPEN", "ESCALATED", "IN_PROGRESS"],
    roleAllowed: CCE_ROLES,
    requireFeedback: true,
  },
  {
    label: "Open",
    labelHindi: "खुला",
    value: "OPEN",
    icon: Clock,
    color: "bg-blue-600 hover:bg-blue-700",
    badgeLabel: "Open",
    badgeLabelHindi: "खुला",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    disabled: ["RESOLVED", "CLOSED", "IN_PROGRESS", "REOPENED"],
  },
  {
    label: "Pending",
    labelHindi: "लंबित",
    value: "PENDING",
    icon: Clock,
    color: "bg-blue-600 hover:bg-blue-700",
    badgeLabel: "Pending",
    badgeLabelHindi: "लंबित",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    disabled: ["RESOLVED", "CLOSED", "IN_PROGRESS", "REOPENED"],
  },
];

export const PRIORITY_ACTIONS = [
  {
    label: "Normal",
    labelHindi: "सामान्य",
    value: "NORMAL",
    icon: Check,
    color: "bg-slate-600 hover:bg-slate-700",
    badgeLabel: "Normal",
    badgeLabelHindi: "सामान्य",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  {
    label: "Urgent",
    labelHindi: "जरूरी",
    value: "URGENT",
    icon: AlertTriangle,
    color: "bg-amber-600 hover:bg-amber-700",
    badgeLabel: "Urgent",
    badgeLabelHindi: "जरूरी",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  {
    label: "Critical",
    labelHindi: "गंभीर",
    value: "CRITICAL",
    icon: AlertCircle,
    color: "bg-red-600 hover:bg-red-700",
    badgeLabel: "Critical",
    badgeLabelHindi: "गंभीर",
    badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  },
];

export const FIELD_VISIT_STATUS = [
  { value: "PENDING", label: "Pending" },
  { value: "SCHEDULED", label: "Scheduled" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "NOT_APPLICABLE", label: "Not Applicable" },

];

export const getFieldVisitBadgeLabel = (status) => {
  if (!status) return null;
  return FIELD_VISIT_STATUS.find(s => s.value.toLowerCase() === status.toLowerCase())?.label || status;
}

export const getFieldVisitStatusClass = (status) => {
  const normStatus = (status || "").toUpperCase();
  if (normStatus === "COMPLETED")
    return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
  if (normStatus === "IN_PROGRESS")
    return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20";
  if (normStatus === "SCHEDULED")
    return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
  if (normStatus === "CANCELLED")
    return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
  if (normStatus === "NOT_APPLICABLE")
    return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
  return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
};

export const getStatusBadgeMeta = (status) => {
  const norm = (status || "").toUpperCase().replace(/[\s-]/g, "_");
  const match = STATUS_ACTIONS.find((a) => a.value === norm);
  if (match) return match;
  // Legacy / fallbacks
  if (norm === "OPEN") {
    return {
      badgeLabel: "Open",
      badgeLabelHindi: "खुला",
      badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    };
  }
  if (norm === "PENDING") {
    return {
      badgeLabel: "Pending",
      badgeLabelHindi: "लंबित",
      badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    };
  }
  if (norm === "REJECTED") {
    return {
      badgeLabel: "Rejected",
      badgeLabelHindi: "अस्वीकृत",
      badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    };
  }
  if (norm === "ESCALATED") {
    return {
      badgeLabel: "Escalated",
      badgeLabelHindi: "अग्रसारित",
      badgeClass:
        "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    };
  }
  if (norm === "FIELD_VISIT") {
    return {
      badgeLabel: "Field Visit",
      badgeLabelHindi: "क्षेत्र दौरा",
      badgeClass: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    };
  }
  // Default fallback
  return {
    badgeLabel: status || "Pending",
    badgeLabelHindi: "लंबित",
    badgeClass: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  };
};

export const getPriorityBadgeMeta = (priority) => {
  const norm = (priority || "").toUpperCase().replace(/[\s-]/g, "_");
  const match = PRIORITY_ACTIONS.find((p) => p.value === norm);
  if (match) return match;
  // Fallbacks
  if (norm === "LOW") {
    return {
      badgeLabel: "Low",
      badgeLabelHindi: "निम्न",
      badgeClass: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
    };
  }
  if (norm === "HIGH") {
    return {
      badgeLabel: "High",
      badgeLabelHindi: "उच्च",
      badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    };
  }
  // Default fallback
  return {
    badgeLabel: priority || "Normal",
    badgeLabelHindi: "सामान्य",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  };
};

export const apiPermissionOptions = [
  { label: "Full Access", value: "ALL" },

  { label: "All Grievance", value: "ALL_GRIEVANCE" },
  { label: "Create Grievance", value: "CREATE_GRIEVANCE" },
  { label: "Update Grievance", value: "UPDATE_GRIEVANCE" },
  { label: "Assign Grievance", value: "ASSIGN_GRIEVANCE" }, //custom
  { label: "My Grievance", value: "MY_COMPLAINT" },
  { label: "Field Visit", value: "FIELD_VISIT" },

  { label: "View Active Users", value: "VIEW_ACTIVE_USERS" },
  { label: "Logout Users", value: "LOGOUT_USERS" }, //custom

  { label: "Source Management", value: "SOURCE_MANAGEMENT" }, //custom

  { label: "Demography Management", value: "DEMOGRAPHY_MANAGEMENT" }, //custom

  { label: "MIS Report", value: "MIS_REPORT" },

  { label: "Officer Tagging", value: "OFFICER_TAGGING" },

  { label: "API Keys Management", value: "API_KEYS_MANAGEMENT" }, //custom
  { label: "Option Management", value: "OPTION_MANAGEMENT" }, //custom

  { label: "Role Management", value: "ROLE_MANAGEMENT" }, //custom

  { label: "Service Management", value: "SERVICE_MANAGEMENT" }, //custom

  { label: "SLA Configuration", value: "SLA_CONFIGURATION" },

  { label: "User Management", value: "USER_MANAGEMENT" },

  { label: "Workflow Management", value: "WORKFLOW_MANAGEMENT" },

  // Dashboards
  { label: "Admin Dashboard", value: "ADMIN_DASHBOARD" },
  { label: "Officer Dashboard", value: "OFFICER_DASHBOARD" },
  { label: "CCE Dashboard", value: "CCE_DASHBOARD" },

  // Operations
  { label: "Operational Dashboard", value: "OPERATIONAL_DASHBOARD" },
  {
    label: "Operational - Call Volume & Traffic",
    value: "OPERATIONAL_CALL_VOLUME",
  },
  {
    label: "Operational - CCE Performance",
    value: "OPERATIONAL_CCE_PERFORMANCE",
  },
  {
    label: "Operational - SLA Performance",
    value: "OPERATIONAL_SLA_PERFORMANCE",
  },
  {
    label: "Operational - Grievance Management",
    value: "OPERATIONAL_GRIEVANCE",
  },
  {
    label: "Operational - Citizen Interaction",
    value: "OPERATIONAL_CITIZEN_INTERACTION",
  },
  { label: "Operational - System Monitoring", value: "OPERATIONAL_SYSTEM" },

  // Call Centre
  // { label: "Incoming Call", value: "INCOMING_CALL" },
  { label: "Call Tracker", value: "CALL_TRACKER" },
  { label: "Call History Log", value: "CALL_HISTORY_LOG" },
  { label: "Shift & Agent", value: "SHIFT_AGENT" },

  // Administration
  { label: "Call History (Admin)", value: "CALL_HISTORY" },
  { label: "Manage Officers", value: "MANAGE_OFFICERS" },
  { label: "Manage CCE Agents", value: "MANAGE_AGENTS" },
  { label: "Audit Trail", value: "AUDIT_TRAIL" },
  { label: "AI Analytical Reports", value: "AI_REPORTS" },
  { label: "Performance Dashboard", value: "PERFORMANCE_DASHBOARD" },
  { label: "Chat", value: "CHAT" },

  { label: "Call statistics", value: "CALL_STATS" },
  { label: "Department Management", value: "DEPARTMENT_MANAGEMENT" },
  { label: "File Size Management", value: "FILE_MANAGEMENT" },
  { label: "Track Agent", value: "TRACK_AGENT" },
  { label: "Knowledge Base", value: "KNOWLEDGE_BASE" }
  // {label : "Skill Management",value : "SKILL_SET_MANAGEMENT"}
];

export const PERMISSIONS = {
  RAISE_COMPLAINTS: ["CREATE_GRIEVANCE"],
  TRACK_COMPLAINTS: ["ALL_GRIEVANCE"],
  FIELD_VISITS: ["FIELD_VISIT"],
  MY_COMPLAINTS: ["MY_COMPLAINT"],
  UPDATE_GRIEVANCE: ["UPDATE_GRIEVANCE"],
  MIS_REPORTS: ["MIS_REPORT"],
  WORKFLOW_MANAGEMENT: ["WORKFLOW_MANAGEMENT"],
  SLA_CONFIGURATION: ["SLA_CONFIGURATION"],
  OFFICER_TAGGING: ["OFFICER_TAGGING"],
  MASTER_DATA: [
    "ROLE_MANAGEMENT",
    "OPTION_MANAGEMENT",
    "SERVICE_MANAGEMENT",
    "DEMOGRAPHY_MANAGEMENT",
    "SOURCE_MANAGEMENT",
    "API_KEYS_MANAGEMENT",
  ],
  USER_MANAGEMENT: ["USER_MANAGEMENT"],
  MANAGE_LINKS: ["ROLE_MANAGEMENT"],

  ROLE_MANAGEMENT: ["ROLE_MANAGEMENT"],
  SERVICE_MANAGEMENT: ["SERVICE_MANAGEMENT"],
  SOURCE_MANAGEMENT: ["SOURCE_MANAGEMENT"],
  DEMOGRAPHY_MANAGEMENT: ["DEMOGRAPHY_MANAGEMENT"],
  OPTION_MANAGEMENT: ["OPTION_MANAGEMENT"],
  API_KEYS_MANAGEMENT: ["API_KEYS_MANAGEMENT"],
  LOGOUT_USERS: ["LOGOUT_USERS"],
  ASSIGN_GRIEVANCE: ["ASSIGN_GRIEVANCE"],

  // New ones
  ADMIN_DASHBOARD: ["ADMIN_DASHBOARD"],
  OFFICER_DASHBOARD: ["OFFICER_DASHBOARD"],
  CCE_DASHBOARD: ["CCE_DASHBOARD"],
  OPERATIONAL_DASHBOARD: [
    "OPERATIONAL_DASHBOARD",
    "OPERATIONAL_CALL_VOLUME",
    "OPERATIONAL_CCE_PERFORMANCE",
    "OPERATIONAL_SLA_PERFORMANCE",
    "OPERATIONAL_GRIEVANCE",
    "OPERATIONAL_CITIZEN_INTERACTION",
    "OPERATIONAL_SYSTEM",
  ],
  OPERATIONAL_CALL_VOLUME: ["OPERATIONAL_DASHBOARD", "OPERATIONAL_CALL_VOLUME"],
  OPERATIONAL_CCE_PERFORMANCE: [
    "OPERATIONAL_DASHBOARD",
    "OPERATIONAL_CCE_PERFORMANCE",
  ],
  OPERATIONAL_SLA_PERFORMANCE: [
    "OPERATIONAL_DASHBOARD",
    "OPERATIONAL_SLA_PERFORMANCE",
  ],
  OPERATIONAL_GRIEVANCE: ["OPERATIONAL_DASHBOARD", "OPERATIONAL_GRIEVANCE"],
  OPERATIONAL_CITIZEN_INTERACTION: [
    "OPERATIONAL_DASHBOARD",
    "OPERATIONAL_CITIZEN_INTERACTION",
  ],
  OPERATIONAL_SYSTEM: ["OPERATIONAL_DASHBOARD", "OPERATIONAL_SYSTEM"],
  AI_REPORTS: ["AI_REPORTS"],
  PERFORMANCE_DASHBOARD: ["PERFORMANCE_DASHBOARD"],
  // INCOMING_CALL: ["INCOMING_CALL"],
  CALL_TRACKER: ["CALL_TRACKER"],
  CALL_HISTORY_LOG: ["CALL_HISTORY_LOG"],
  SHIFT_AGENT: ["SHIFT_AGENT"],
  CALL_HISTORY: ["CALL_HISTORY"],
  MANAGE_OFFICERS: ["MANAGE_OFFICERS"],
  MANAGE_AGENTS: ["MANAGE_AGENTS"],
  AUDIT_TRAIL: ["AUDIT_TRAIL"],
  CHAT: ["CHAT"],

  CALL_STATS: ["CALL_STATS"],
  DEPARTMENT_MANAGEMENT: ["DEPARTMENT_MANAGEMENT"],
  FILE_MANAGEMENT: ["FILE_MANAGEMENT"],
  TRACK_AGENT: ["TRACK_AGENT"],
  KNOWLEDGE_BASE: ["KNOWLEDGE_BASE"]
  // SKILL_SET_MANAGEMENT: ["SKILL_SET_MANAGEMENT"]
};
