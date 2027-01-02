import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  LogOut,
  Settings,
  CheckCircle2,
  AlertCircle,
  Info,
  Shield,
  Loader2,
  Sun,
  Moon,
} from "lucide-react";
import { PORTAL_META } from "@/lib/biharData";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBreakStatus,
  postStartBreak,
  postStopBreak,
  postPulse,
} from "@/api/breaks.api";
import {
  deleteTokenFromStorage,
  getErrorToast,
  getSuccessToast,
} from "@/utils/helpers";
import BreakOverlay from "./break-timer/BreakOverlay";
import BreakReasonDialog from "./break-timer/BreakReasonDialog";
import { postLogout } from "@/api/auth.api";
import { useAuth } from "@/context/AuthContext";
import { useCall } from "@/context/CallContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import SearchComplaints from "@/components/SearchComplaints";
import { LangSelectorSmall } from "@/components/LangSelector";
import Notifications from "@/components/Notifications";
import RoleSwitchPopover from "@/components/RoleSwitchPopover";
import clsx from "clsx";
import TopCallStatusIcon from "@/pages/crm/incoming-calls/TopCallStatusIcon";

const STAFF_NOTIFICATIONS = [
  {
    id: 1,
    text: "3 new complaints assigned to your ward",
    time: "10m ago",
    type: "info",
  },
  {
    id: 2,
    text: "SLA breach warning: 2 complaints approaching deadline",
    time: "30m ago",
    type: "warning",
  },
  {
    id: 3,
    text: "Shift change reminder: Handover at 2:00 PM",
    time: "1h ago",
    type: "info",
  },
];

 function TopBar({ onToggleSidebar, sidebarOpen }) {
  const {
    profile: profileData,
    setProfile: setProfileData,
    profiledata: profileMetaData,
  } = useAuth();

  const { t } = useLanguage();
  const { theme, toggle: toggleTheme } = useTheme();
  const { refetchStatus } = useCall();
  const navigate = useNavigate();
  const isSuperAdmin = profileMetaData?.isAdmin;
  const isCRM = profileMetaData?.isCRM;
  const isCCE = profileMetaData?.isCCE;
  const isOfficer = profileMetaData?.isOfficer;
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSwitcher, setShowSwitcher] = useState(false);
  const [showBreakDialog, setShowBreakDialog] = useState(false);
  const [selectedBreakReason, setSelectedBreakReason] = useState("");
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const switcherRef = useRef(null);
  const isCRMRef = useRef(isCRM ? true : false);

  const notifications = STAFF_NOTIFICATIONS;

  const { data: breakStatusData, refetch: refetchBreakStatus } = useQuery({
    queryKey: ["breakStatus"],
    queryFn: getBreakStatus,
    enabled: true,
  });

  const breakStatus = breakStatusData?.data?.data || breakStatusData?.data;
  const activeBreak = breakStatusData?.data?.data?.activeBreak;

  const startBreakMutation = useMutation({
    mutationFn: (breakReason) => postStartBreak({ breakReason }),
    onSuccess: (res, breakReason) => {
      setShowBreakDialog(false);
      setSelectedBreakReason("");
      refetchBreakStatus();
      refetchStatus?.();
      getSuccessToast(
        res?.data?.message || `Break started (${breakReason})`,
      );
    },
    onError: (err) => {
      setSelectedBreakReason("");
      getErrorToast(err);
    },
  });

  const stopBreakMutation = useMutation({
    mutationFn: postStopBreak,
    onSuccess: (res) => {
      refetchBreakStatus();
      refetchStatus?.();
      getSuccessToast(res?.data?.message || "Break stopped successfully");
    },
    onError: (err) => {
      getErrorToast(err);
    },
  });

  const handleSelectBreakReason = (reason) => {
    const breakReason = reason?.name || reason?.breakReason || String(reason);
    setSelectedBreakReason(breakReason);
    startBreakMutation.mutate(breakReason);
  };

  const pulseMutation = useMutation({
    mutationFn: postPulse,
  });

  useEffect(() => {
    let timer = null;
    // if (breakStatus && breakStatus.isBreak === false) {
      if (document.visibilityState === "visible") {
        pulseMutation.mutate({
          isActiveOnScreen: true,
          screenState: "ACTIVE",
        });
      }else{
        pulseMutation.mutate({
          isActiveOnScreen: false,
          screenState: "BACKGROUND",
        });
      }
      timer = setInterval(() => {
        // console.log({visible : document.visibilityState});
        if (document.visibilityState === "visible") {
          pulseMutation.mutate({
            isActiveOnScreen: true,
            screenState: "ACTIVE",
          });
        }
        else{
          pulseMutation.mutate({
            isActiveOnScreen: false,
            screenState: "BACKGROUND",
          });
        }
      }, 50000);
    // }
    return () => clearInterval(timer);
  }, [breakStatus?.isBreak]);

  const portalLabel = profileMetaData?.isAdmin
    ? t("Super Admin", "सुपर एडमिन")
    : profileMetaData?.isCRM
      ? t("CRM / Call Centre", "सीआरएम / कॉल सेंटर")
      : t("Officer Portal", "अधिकारी पोर्टल");

  const settingsPath = profileMetaData?.isAdmin
    ? "/admin/settings"
    : profileMetaData?.isCRM
      ? // ? "/crm/settings"
        null
      : null;

  // : "/officer/settings";

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target))
        setShowNotifs(false);
      if (profileRef.current && !profileRef.current.contains(e.target))
        setShowProfile(false);
      if (switcherRef.current && !switcherRef.current.contains(e.target))
        setShowSwitcher(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const qc = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: postLogout,
    onSuccess: () => {
      // localStorage.removeItem("usertoken");
      // sessionStorage.removeItem("usertoken");
      deleteTokenFromStorage();
      localStorage.removeItem("role");

      // localStorage.removeItem("off-lang");
      // localStorage.removeItem("cce-lang");

      setProfileData(null);
      navigate(isCRMRef.current ? "/staff-login?role=cce" : "/staff-login");
      qc.removeQueries();
    },
    onError: (err) => {
      console.error("Logout API failed:", err);
      // Revert/proceed on failure to avoid blocking users
      // localStorage.removeItem("usertoken");
      // sessionStorage.removeItem("usertoken");
      deleteTokenFromStorage();

      localStorage.removeItem("role");

      //     localStorage.removeItem("off-lang");
      // localStorage.removeItem("cce-lang");
      setProfileData(null);
      navigate(isCRMRef.current ? "/staff-login?role=cce" : "/staff-login");
      qc.removeQueries();
    },
  });

  const handleLogout = () => {
    isCRMRef.current = isCRM;
    setProfileData(null);
    logoutMutation.mutate();
  };

  const notifIcon = (type) => {
    if (type === "success")
      return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    if (type === "warning")
      return <AlertCircle className="w-4 h-4 text-amber-500" />;
    return <Info className="w-4 h-4 text-blue-500" />;
  };

  return (
    <header className="h-14 bg-background border-b border-border flex items-center justify-between px-4 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          title={
            sidebarOpen
              ? t("Collapse sidebar", "साइडबार छोटा करें")
              : t("Expand sidebar", "साइडबार बढ़ाएं")
          }
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <div className="text-[11px] text-muted-foreground font-medium hidden sm:block">
            {portalLabel}
          </div>
          <div
            className={clsx(
              "text-xs lg:text-sm font-bold text-foreground  hidden sm:block lg:hidden xl:block",
              t("-mt-0.5", "mt-0"),
            )}
          >
            {t(PORTAL_META.nameEasy, "बिहार ई-शिकायत")}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <SearchComplaints />

        {/* Profile switcher for officer and CRM */}
        {/* {profiles && (
          <div className="relative" ref={switcherRef}>
            <button
              onClick={() => setShowSwitcher(!showSwitcher)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-primary bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentProfile.label}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {showSwitcher && (
              <div className="absolute right-0 top-11 w-64 bg-white border border-border rounded-xl shadow-xl overflow-hidden z-50">
                <div className="px-4 py-2.5 border-b border-border bg-muted/50">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Switch Profile View
                  </span>
                </div>
                {profiles.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSwitchProfile(p.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted transition-colors ${p.id === currentProfileId ? "bg-blue-50" : ""}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-[10px] font-bold">
                      {p.avatar}
                    </div>
                    <div className="text-left flex-1">
                      <div className="font-medium text-sm">{p.label}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {p.user}
                      </div>
                    </div>
                    {p.id === currentProfileId && (
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )} */}

        {/* Language Selector */}
        {<LangSelectorSmall className="shrink-0" />}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="min-w-4 w-4 sm:min-w-4 sm:w-4 lg:w-5 lg:min-w-5 aspect-square flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          title={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {theme === "dark" ? <Sun className="" /> : <Moon className="" />}
        </button>

        <Notifications />
        <RoleSwitchPopover />

        {isCCE && (
          <button
            onClick={() => setShowBreakDialog(true)}
            disabled={startBreakMutation.isPending || stopBreakMutation.isPending}
            className="px-3 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-50 text-nowrap"
          >
            {startBreakMutation.isPending && (
              <Loader2 className="w-3 h-3 animate-spin" />
            )}
            {t("Start Break", "ब्रेक शुरू करें")}
          </button>
        )}
        {isCRM && (
          <TopCallStatusIcon
            isCCE={Boolean(isCCE)}
            isOnBreak={Boolean(breakStatus?.isBreak)}
            isBreakStatusLoaded={breakStatus !== undefined}
            onStatusUpdated={refetchBreakStatus}
          />
        )}

        <BreakReasonDialog
          open={showBreakDialog}
          onOpenChange={(nextOpen) => {
            if (!startBreakMutation.isPending) {
              setShowBreakDialog(nextOpen);
            }
          }}
          onSelectReason={handleSelectBreakReason}
          isStarting={startBreakMutation.isPending}
          selectedReasonName={selectedBreakReason}
        />

        {/* <Link
          to="/"
          className="px-3 py-1.5 text-xs font-medium text-primary bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
        >
          Switch Portal
        </Link> */}

        {breakStatus?.isBreak && (
          <BreakOverlay
            // breakStartedAt={breakStatus?.breakStartedAt}
            onEndBreak={() => stopBreakMutation.mutate()}
            isEnding={stopBreakMutation.isPending}
            activeBreak={activeBreak}
            breakReason={breakStatus?.breakReason || activeBreak?.breakReason}
            reasonCode={breakStatus?.reasonCode || activeBreak?.reasonCode}
          />
        )}

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 pl-3 border-l border-border"
          >
            <div className="min-w-9 min-h-9 w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
              {profileData?.name?.slice(0, 2)?.toUpperCase()}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-semibold text-foreground leading-tight">
                {profileData?.name}
              </div>
              <div className="text-[11px] text-muted-foreground leading-tight">
                {t(
                  profileData?.role?.designationEnglish ?? profileData?.role,
                  profileData?.role?.designationHindi ??
                    (profileData?.role?.designationEnglish ||
                      profileData?.role),
                )}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
          </button>
          {showProfile && (
            <div className="absolute right-0 top-12 w-56 bg-background border border-border rounded-xl shadow-xl overflow-hidden z-50">
              <Link
                to="/profile"
                onClick={() => setShowProfile(false)}
                className="block px-4 py-3 border-b border-border hover:bg-muted/60 transition-colors"
              >
                <div className="font-semibold text-sm">{profileData?.name}</div>
                <div className="text-xs text-muted-foreground">
                  {t(
                    profileData?.role?.designationEnglish ?? profileData?.role,
                    profileData?.role?.designationHindi ??
                      (profileData?.role?.designationEnglish ||
                        profileData?.role),
                  )}
                </div>
              </Link>
              {settingsPath && (
                <Link
                  to={settingsPath}
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted"
                >
                  <Settings className="w-4 h-4 text-muted-foreground" />{" "}
                  {t("Settings", "सेटिंग्स")}
                </Link>
              )}
              {isSuperAdmin && (
                <Link
                  to="/admin/users"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted"
                >
                  <Shield className="w-4 h-4 text-muted-foreground" />{" "}
                  {t("Manage Access", "पहुंच प्रबंधित करें")}
                </Link>
              )}
              <button
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 border-t border-border disabled:opacity-50"
              >
                {logoutMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin text-destructive" />
                ) : (
                  <LogOut className="w-4 h-4" />
                )}
                {logoutMutation.isPending
                  ? t("Logging out...", "लॉग आउट हो रहा है...")
                  : t("Logout", "लॉगआउट")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default React.memo(TopBar);
