import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Search,
  Users,
  FileBarChart,
  ShieldCheck,
  Building2,
  Phone,
  Workflow,
  SlidersHorizontal,
  UserCog,
  Activity,
  TrendingUp,
  BarChart3,
  Zap,
  ChevronDown,
  X,
  History,
  ClipboardList,
  MessageSquare,
  Coffee,
  UserCheck,
  ListTodo,
  BookOpen,
} from "lucide-react";
import { PORTAL_META } from "@/lib/biharData";
import {
  ADMIN_ROLES,
  CCE_ONLY_ROLES,
  CCS_ONLY_ROLES,
  CCE_ROLES,
  PERMISSIONS,
} from "@/utils/constants";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useCall } from "@/context/CallContext";
import CallCardWrapper from "@/pages/crm/incoming-calls/components/CallCardWrapper";
import biharGovtLogo from "@/assets/bihar_govt.png";

export const sidebarSections = [
  {
    title: "Overview",
    titleHindi: "अवलोकन",
    items: [
      {
        label: "Dashboard",
        labelHindi: "डैशबोर्ड",
        path: "/admin",
        icon: LayoutDashboard,
        permissions: PERMISSIONS.ADMIN_DASHBOARD,
      },
      {
        label: "Officer Dashboard",
        labelHindi: "अधिकारी डैशबोर्ड",
        path: "/officer",
        icon: LayoutDashboard,
        permissions: PERMISSIONS.OFFICER_DASHBOARD,
      },
      {
        label: "CCE Dashboard",
        labelHindi: "ग्राहक सेवा अधिकारी डैशबोर्ड",
        path: "/crm",
        icon: LayoutDashboard,
        permissions: PERMISSIONS.CCE_DASHBOARD,
        rolePermissions: { exclude: [...ADMIN_ROLES] },
        updateLabel: (obj, t) => {
          if (obj?.isCCE) {
            return t("CCE Dashboard", "ग्राहक सेवा अधिकारी डैशबोर्ड");
          } else {
            return t("Supervisor Dashboard", "पर्यवेक्षक डैशबोर्ड");
          }
        },
      },
    ],
  },
  {
    title: "Operations",
    titleHindi: "संचालन",
    items: [
      {
        label: "Operational Dashboards",
        labelHindi: "परिचालन डैशबोर्ड",
        path: "/admin/operational",
        icon: Activity,
        permissions: PERMISSIONS.OPERATIONAL_DASHBOARD,
        children: [
          {
            label: "Call Volume & Traffic",
            labelHindi: "कॉल वॉल्यूम और ट्रैफ़िक",
            path: "/admin/operational?tab=call-volume",
            permissions: PERMISSIONS.OPERATIONAL_CALL_VOLUME,
          },
          {
            label: "CCE Performance",
            labelHindi: "ग्राहक सेवा अधिकारी प्रदर्शन",
            path: "/admin/operational?tab=cce-performance",
            permissions: PERMISSIONS.OPERATIONAL_CCE_PERFORMANCE,
          },
          {
            label: "SLA Performance",
            labelHindi: "एसएलए प्रदर्शन",
            path: "/admin/operational?tab=sla-performance",
            permissions: PERMISSIONS.OPERATIONAL_SLA_PERFORMANCE,
          },
          {
            label: "Grievance Management",
            labelHindi: "शिकायत प्रबंधन",
            path: "/admin/operational?tab=grievance",
            permissions: PERMISSIONS.OPERATIONAL_GRIEVANCE,
          },
          {
            label: "Citizen Interaction",
            labelHindi: "नागरिक बातचीत",
            path: "/admin/operational?tab=citizen-interaction",
            permissions: PERMISSIONS.OPERATIONAL_CITIZEN_INTERACTION,
          },
          {
            label: "System Monitoring",
            labelHindi: "सिस्टम निगरानी",
            path: "/admin/operational?tab=system",
            permissions: PERMISSIONS.OPERATIONAL_SYSTEM,
          },
        ],
      },
      {
        label: "CCE Operational Dashboard",
        labelHindi: "ग्राहक सेवा अधिकारी परिचालन डैशबोर्ड",
        path: "/crm/operational",
        icon: Activity,
        rolePermissions: { include: [...CCS_ONLY_ROLES] },
      },
      {
        label: "AI Analytical Reports",
        labelHindi: "एआई विश्लेषणात्मक रिपोर्ट",
        path: "/admin/ai-reports",
        icon: TrendingUp,
        permissions: PERMISSIONS.AI_REPORTS,
      },
      {
        label: "Performance Dashboard",
        labelHindi: "प्रदर्शन डैशबोर्ड",
        path: "/admin/performance",
        icon: BarChart3,
        permissions: PERMISSIONS.PERFORMANCE_DASHBOARD,
      },
    ],
  },
  {
    title: "Complaints",
    titleHindi: "शिकायतें",
    items: [
      {
        label: "My Complaints",
        labelHindi: "मेरी शिकायतें",
        path: "/officer/complaints",
        icon: Search,
        permissions: PERMISSIONS.MY_COMPLAINTS,
      },
      {
        label: "Field Visits",
        labelHindi: "क्षेत्रीय दौरे",
        path: "/officer/field-visits",
        icon: ClipboardList,
        permissions: PERMISSIONS.FIELD_VISITS,
      },
      {
        label: "Register Complaint",
        labelHindi: "शिकायत दर्ज करें",
        path: "/crm/raise",
        icon: FileText,
        permissions: PERMISSIONS.RAISE_COMPLAINTS,
        rolePermissions: { include: [...CCE_ONLY_ROLES] },
      },
      {
        label: "Check Complaint Status",
        labelHindi: "शिकायत की स्थिति जाँचें",
        path: "/crm/track-complaint",
        icon: Search,
        permissions: PERMISSIONS.TRACK_COMPLAINTS,
      },
      {
        label: "Email Complaint",
        labelHindi: "ईमेल",
        path: "/crm/inmail",
        icon: MessageSquare,
        rolePermissions: { include: [...CCE_ROLES] },

        // permissions: PERMISSIONS.TRACK_COMPLAINTS,
      },
    ],
  },
  {
    title: "Call Centre",
    titleHindi: "कॉल सेंटर",
    items: [
      {
        label: "Incoming Call",
        labelHindi: "प्राप्त कॉल",
        path: "/crm/incoming-call",
        icon: Phone,
        // permissions: PERMISSIONS.INCOMING_CALL,
        rolePermissions: { include: [...CCE_ROLES] },
      },
      {
        label: "My Tasks",
        labelHindi: "मेरे कार्य",
        path: "/crm/tasks",
        icon: ListTodo,
        rolePermissions: { include: [...CCE_ROLES] },
      },
      {
        label: "Call Tracker",
        labelHindi: "कॉल ट्रैकर",
        path: "/crm/calls",
        icon: Phone,
        permissions: PERMISSIONS.CALL_TRACKER,
      },
      {
        label: "Call History Log",
        labelHindi: "कॉल इतिहास लॉग",
        path: "/crm/history",
        icon: History,
        permissions: PERMISSIONS.CALL_HISTORY_LOG,
      },
      {
        label: "Track Agent",
        labelHindi: "एजेंट ट्रैक करें",
        path: "/crm/track-agent",
        icon: UserCheck,
        permissions: PERMISSIONS.TRACK_AGENT,
      },
      {
        label: "Shift Management",
        labelHindi: "शिफ्ट प्रबंधन",
        path: "/crm/shift",
        icon: Users,
        permissions: PERMISSIONS.SHIFT_AGENT,
      },
      {
        label: "Call Stats",
        labelHindi: "कॉल आँकड़े",
        path: "/crm/call-stats",
        icon: Users,
        permissions: PERMISSIONS.CALL_STATS,
      },
      {
        label: "My Breaks",
        labelHindi: "मेरे ब्रेक",
        path: "/crm/my-breaks",
        icon: Coffee,
        rolePermissions: { include: [...CCE_ONLY_ROLES] },
      },
    ],
  },
  {
    title: "MIS & Reports",
    titleHindi: "एमआईएस और रिपोर्ट",
    items: [
      {
        label: "MIS Reports",
        labelHindi: "एमआईएस रिपोर्ट",
        path: "/admin/mis?report=summary",
        icon: FileBarChart,
        permissions: PERMISSIONS.MIS_REPORTS,
      },
      {
        label: "Call History",
        labelHindi: "कॉल इतिहास",
        path: "/admin/call-history",
        icon: History,
        permissions: PERMISSIONS.CALL_HISTORY,
      },
      {
        label: "Chat History",
        labelHindi: "चैट इतिहास",
        path: "/admin/chat-history",
        icon: MessageSquare,
        rolePermissions: { include: [...ADMIN_ROLES] },
      },
    ],
  },
  {
    title: "Configuration",
    titleHindi: "कॉन्फ़िगरेशन",
    items: [
      {
        label: "Workflow Config",
        labelHindi: "कार्यप्रवाह कॉन्फ़िगरेशन",
        path: "/admin/workflow",
        icon: Workflow,
        permissions: PERMISSIONS.WORKFLOW_MANAGEMENT,
      },
      {
        label: "SLA Configuration",
        labelHindi: "एसएलए कॉन्फ़िगरेशन",
        path: "/admin/sla",
        icon: SlidersHorizontal,
        permissions: PERMISSIONS.SLA_CONFIGURATION,
      },
      {
        label: "Officer Tagging",
        labelHindi: "अधिकारी टैगिंग",
        path: "/admin/officer-tagging",
        icon: UserCog,
        permissions: PERMISSIONS.OFFICER_TAGGING,
      },
      {
        label: "Master Data",
        labelHindi: "मास्टर डेटा",
        path: "/admin/master-data",
        icon: Building2,
        permissions: PERMISSIONS.MASTER_DATA,
      },
      {
        label: "Knowledge Base",
        labelHindi: "ज्ञानकोष",
        path: "/admin/knowledge-base",
        icon: BookOpen,
        permissions: PERMISSIONS.KNOWLEDGE_BASE,
      },
    ],
  },
  {
    title: "Administration",
    titleHindi: "प्रशासन",
    items: [
      {
        label: "User Management",
        labelHindi: "उपयोगकर्ता प्रबंधन",
        path: "/admin/users",
        icon: Users,
        permissions: PERMISSIONS.USER_MANAGEMENT,
      },
      // {
      //   label: "Manage Officers",
      //   path: "/admin/officers",
      //   icon: HardHat,
      //   permissions: PERMISSIONS.MANAGE_OFFICERS,
      // },
      // {
      //   label: "Manage CCE Agents",
      //   path: "/admin/agents",
      //   icon: Headphones,
      //   permissions: PERMISSIONS.MANAGE_AGENTS,
      // },
      // {
      //   label: "Manage Links",
      //   path: "/admin/manage-links",
      //   icon: Network,
      //   permissions: PERMISSIONS.MANAGE_LINKS,
      // },
      // {
      //   label: "Audit Trail",
      //   path: "/admin/audit",
      //   icon: ScrollText,
      //   permissions: PERMISSIONS.AUDIT_TRAIL,
      // },
    ],
  },
];

const roleConfig = {
  superadmin: {
    label: "Super Admin",
    color: "text-sky-400",
    sections: sidebarSections,
  },
  officer: {
    label: "Officer",
    color: "text-emerald-400",
    sections: sidebarSections,
  },
  crm: {
    label: "CRM Agent",
    color: "text-amber-400",
    sections: sidebarSections,
  },
};

// Profile-specific sidebar label overrides
const profileLabelOverrides = {
  crm: {
    supervisor: { "Shift & Agent": "Shift Management" },
    agent: { "Shift & Agent": "My Shift" },
  },
};

function NavItem({ item, onNavigate, overrideLabel }) {
  const { hasPermission, profiledata } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  // Handle language translation for overrides and regular labels
  let translatedLabel = item?.updateLabel
    ? item.updateLabel({ isCCE: profiledata?.isCCE }, t)
    : t(item.label, item.labelHindi);
  if (overrideLabel) {
    if (overrideLabel === "Shift Management") {
      translatedLabel = t("Shift Management", "शिफ्ट प्रबंधन");
    } else if (overrideLabel === "My Shift") {
      translatedLabel = t("My Shift", "मेरी शिफ्ट");
    } else {
      translatedLabel = t(overrideLabel, overrideLabel);
    }
  }

  const isActive =
    location.pathname === item.path ||
    location.pathname + location.search === item.path ||
    (item.path && location.pathname === item.path.split("?")[0]);

  const visibleChildren = (item.children || []).filter((child) =>
    hasPermission(child.permissions),
  );

  const hasChildren = visibleChildren.length > 0;
  const childActive =
    hasChildren &&
    visibleChildren.some((c) => location.pathname + location.search === c.path);
  const [expanded, setExpanded] = useState(isActive || childActive);
  const Icon = item.icon;

  if (hasChildren) {
    return (
      <div className="mb-0.5">
        <button
          onClick={() => setExpanded(!expanded)}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm w-full transition-all ${
            isActive || childActive
              ? "bg-sidebar-primary text-white font-medium shadow-md"
              : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          }`}
        >
          <Icon className="w-4 h-4 shrink-0" />
          <span className="truncate flex-1 text-left">{translatedLabel}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
        {expanded && (
          <div className="ml-4 mt-0.5 space-y-0.5 border-l border-sidebar-border pl-3">
            {visibleChildren.map((child, ci) => {
              const childIsActive =
                location.pathname + location.search === child.path;
              return (
                <Link
                  key={ci}
                  to={child.path}
                  onClick={onNavigate}
                  className={`block px-3 py-1.5 rounded-lg text-xs transition-all ${
                    childIsActive
                      ? "bg-sidebar-accent text-white font-medium"
                      : "text-sidebar-foreground/50 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  }`}
                >
                  {t(child.label, child.labelHindi)}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm mb-0.5 transition-all ${
        isActive
          ? "bg-sidebar-primary text-white font-medium shadow-md"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      }`}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span className="truncate">{translatedLabel}</span>
    </Link>
  );
}

export default function Sidebar({
  role = "superadmin",
  profile,
  open = true,
  onClose,
}) {
  const config = roleConfig[role] || roleConfig.superadmin;
  const overrides = profileLabelOverrides[role]?.[profile] || {};
  const { hasPermission, profiledata, hasRolePermission } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const { hasActiveCall } = useCall();

  const isOnIncomingPage = location.pathname === "/crm/incoming-call";
  const shouldShowSidebarCard = Boolean(
    profiledata?.isCRM && hasActiveCall && !isOnIncomingPage
  );

  const navRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedScrollTop = sessionStorage.getItem("sidebar-scroll-position");
      if (savedScrollTop && navRef.current) {
        requestAnimationFrame(() => {
          if (navRef.current) {
            navRef.current.scrollTop = parseInt(savedScrollTop, 10);
          }
        });
      }
    }
  }, []);

  const handleScroll = (e) => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(
        "sidebar-scroll-position",
        e.currentTarget.scrollTop,
      );
    }
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border
          transition-all duration-300 ease-in-out z-50

          fixed top-0 left-0 h-full w-64
          ${open ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0 lg:relative lg:sticky lg:top-0 lg:h-screen lg:z-auto
          ${open ? "lg:w-64" : "lg:w-0 lg:overflow-hidden lg:border-r-0"}
        `}
      >
        <div className="w-64 flex flex-col h-full">
          <div className="px-4 py-3.5 border-b border-sidebar-border flex items-center justify-between shrink-0">
            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center border border-sidebar-border/30 shrink-0 shadow-sm">
                <img
                  src={biharGovtLogo}
                  alt="Government of Bihar"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-white leading-tight truncate">
                  {t(PORTAL_META.nameEasy, "सहयोग हेल्पलाइन")}
                </div>
                <div className="text-[10px] text-sidebar-foreground/60 leading-tight">
                  {t("Govt. of Bihar", "बिहार सरकार")}
                </div>
              </div>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-1 hover:bg-sidebar-accent rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav
            ref={navRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto scrollbar-thin py-3 px-3"
          >
            {config.sections.map((section, si) => {
              const visibleItems = section.items
                .filter((item) =>
                  item.permissions ? hasPermission(item.permissions) : true,
                )
                .filter((item) =>
                  item?.rolePermissions
                    ? hasRolePermission(item?.rolePermissions)
                    : true,
                );

              if (visibleItems.length === 0) return null;

              return (
                <div key={si} className="mb-4">
                  <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
                    {t(section.title, section.titleHindi)}
                  </div>
                  {visibleItems.map((item, ii) => (
                    <NavItem
                      key={`${si}-${ii}`}
                      item={item}
                      onNavigate={onClose}
                      overrideLabel={overrides[item.label]}
                    />
                  ))}
                </div>
              );
            })}
          </nav>

          {shouldShowSidebarCard && (
            <div className="p-3 border-t border-sidebar-border bg-sidebar-accent/20 shrink-0">
              <CallCardWrapper variant="sidebar" />
            </div>
          )}

          {profiledata?.isAdmin && (
            <div className="px-4 py-3 border-t border-sidebar-border text-[10px] text-sidebar-foreground/50">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-3 h-3 text-emerald-400" />
                <span className="font-medium text-sidebar-foreground/70">
                  {t("System Status", "सिस्टम स्थिति")}
                </span>
              </div>
              <div>
                {t("All services operational", "सभी सेवाएं सक्रिय हैं")}
              </div>
              <div className="mt-1">{PORTAL_META.version}</div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
