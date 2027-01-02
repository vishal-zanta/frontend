import React, { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Search,
  MessageSquare,
  Menu,
  LogOut,
  User,
  ChevronDown,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { useIdleTimer } from "react-idle-timer";
import { useQueryClient } from "@tanstack/react-query";
import { PORTAL_META } from "@/lib/biharData";
import biharGovtLogo from "@/assets/bihar_govt.webp";
import { useProfile } from "@/context/ProfileContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import LangSelector from "@/components/LangSelector";
import AccessibilityTools from "@/components/AccessibilityTools";
import ProfileUpdateForm from "@/components/ProfileUpdateForm";
import { deleteCitizenTokenFromStorage } from "@/lib/axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const citizenSections = [
  {
    title: "Overview",
    titleHindi: "अवलोकन",
    items: [
      {
        label: "Dashboard",
        labelHindi: "डैशबोर्ड",
        path: "/citizen",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Grievances",
    titleHindi: "शिकायतें",
    items: [
      {
        label: "Register Complaint",
        labelHindi: "शिकायत दर्ज करें",
        path: "/citizen/raise",
        icon: FileText,
      },
      {
        label: "Check Complaint Status",
        labelHindi: "शिकायत की स्थिति देखें",
        path: "/citizen/track",
        icon: Search,
      },
    ],
  },
  {
    title: "Support",
    titleHindi: "सहायता",
    items: [
      {
        label: "Feedback",
        labelHindi: "प्रतिक्रिया",
        path: "/citizen/feedback",
        icon: MessageSquare,
      },
    ],
  },
];

function CitizenSidebar({ open, onClose }) {
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path) => {
    const clean = path.split("?")?.[0];
    return clean === location.pathname;
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border z-50 transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="h-14 border-b border-sidebar-border flex items-center justify-between px-4 shrink-0">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center border border-sidebar-border/30 shrink-0 shadow-sm">
                <img
                  src={biharGovtLogo}
                  alt="Government of Bihar"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-sm leading-tight text-white">
                {t(PORTAL_META.name, PORTAL_META.nameHindi)}
              </span>
            </Link>
            <button
              onClick={onClose}
              className="p-1 hover:bg-sidebar-accent rounded-lg lg:hidden text-sidebar-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-3 space-y-4">
            {citizenSections.map((section, idx) => (
              <div key={idx} className="space-y-1">
                <div className="px-3 text-[10px] font-bold text-sidebar-foreground/40 uppercase tracking-wider">
                  {t(section.title, section.titleHindi)}
                </div>
                <div className="space-y-0.5">
                  {section.items.map((item, itemIdx) => {
                    const Icon = item.icon || LayoutDashboard;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={itemIdx}
                        to={item.path}
                        onClick={() => {
                          if (
                            typeof window !== "undefined" &&
                            window.innerWidth < 1024
                          ) {
                            onClose();
                          }
                        }}
                        className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg hover:bg-sidebar-accent hover:text-white transition-all ${
                          active
                            ? "bg-sidebar-accent text-white"
                            : "text-sidebar-foreground/80"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{t(item.label, item.labelHindi)}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

function CitizenTopBar({ onToggleSidebar }) {
  const navigate = useNavigate();
  const { profile, setProfile } = useProfile();
  const { t } = useLanguage();
  const { theme, toggle } = useTheme();
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);
  const qc = useQueryClient();

  const fullName = profile?.fullName || "Citizen";
  const avatar =
    fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "C";

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    deleteCitizenTokenFromStorage();
    setProfile(null);
    navigate("/");
    qc.removeQueries({ queryKey: ["citizen-auth-profile"] });
  };

  useIdleTimer({
    timeout: 15 * 60 * 1000,
    onIdle: handleLogout,
    debounce: 500,
    crossTab: true,
  });

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-4 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1 hover:bg-muted rounded-lg text-foreground focus:outline-none lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span
          onClick={() => navigate("/citizen")}
          className="font-semibold text-foreground text-sm lg:text-base hidden sm:inline cursor-pointer"
        >
          {t(
            `Welcome, ${profile?.fullName ?? "Citizen"}!`,
            `स्वागत है, ${profile?.fullName ?? "Citizen"}!`,
          )}
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <AccessibilityTools />
        <LangSelector />

        <button
          type="button"
          onClick={toggle}
          title={
            theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
          }
          aria-label="Toggle theme"
          className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground rounded-lg transition-colors cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-1.5 hover:bg-muted rounded-lg transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              {avatar}
            </div>
            <div className="text-left hidden md:block leading-none">
              <div className="text-xs font-bold text-foreground">{fullName}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">
                {profile?.mobile || "Citizen"}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground hidden md:block" />
          </button>
          {showProfile && (
            <div className="absolute right-0 mt-1.5 w-48 bg-card rounded-xl border border-border shadow-lg py-1 z-50">
              <div className="px-3 py-2 border-b border-border">
                <div className="text-xs font-bold text-foreground">
                  {fullName}
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5">
                  {profile?.mobile || "Citizen"}
                </div>
              </div>
              <Link
                to="/citizen/settings"
                onClick={() => setShowProfile(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-muted transition-colors"
              >
                <User className="w-4 h-4 text-muted-foreground" />
                {t("Profile", "प्रोफ़ाइल")}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive transition-colors text-left cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-destructive/80" />
                {t("Logout", "लॉगआउट")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default function CitizenPortalLayout({ children }) {
  const [dialog, setDialog] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024;
    }
    return true;
  });
  const { profile, setProfile } = useProfile();
  const { t } = useLanguage();

  useEffect(() => {
    if (profile && !profile?.fullName) {
      setDialog(true);
    } else if (profile?.fullName) {
      setDialog(false);
    }
  }, [profile]);

  return (
    <div className="flex min-h-screen bg-background">
      <CitizenSidebar
        open={sidebarOpen}
        onClose={() => {
          if (typeof window !== "undefined" && window.innerWidth < 1024) {
            setSidebarOpen(false);
          }
        }}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <CitizenTopBar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 min-w-0 overflow-x-clip">
          {children || <Outlet />}
        </main>
      </div>

      <Dialog open={dialog === true} onOpenChange={() => {}}>
        <DialogContent
          showCloseButton={false}
          onPointerDownOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
          className="sm:max-w-xl max-h-[90vh] overflow-y-auto"
        >
          <DialogHeader>
            <DialogTitle>
              {t("Update Profile", "प्रोफ़ाइल अपडेट करें")}
            </DialogTitle>
            <DialogDescription>
              {t(
                "Please fill in your profile details to proceed.",
                "आगे बढ़ने के लिए कृपया अपनी प्रोफ़ाइल विवरण भरें।",
              )}
            </DialogDescription>
          </DialogHeader>
          <ProfileUpdateForm
            onSuccess={(data) => {
              setProfile(data);
              setDialog(false);
            }}
            initialData={profile}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
