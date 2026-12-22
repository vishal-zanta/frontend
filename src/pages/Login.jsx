import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LogIn,
  Mail,
  Lock,
  Loader2,
  Eye,
  EyeOff,
  User,
  Phone,
} from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { postLogin, getProfile, checkExtension } from "@/api/auth.api";
import { sidebarSections } from "@/components/Sidebar";
import { checkPermissionManual, getTokenFromStorage, setTokenToStorage } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import { RolesList } from "./RoleSelect";

export default function Login() {
  const { state } = useLocation();
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();

  const roleParam = searchParams.get("role") || searchParams.get("mode") || "";
  const loginMode =
    roleParam.toLowerCase() === "cce" ||
    roleParam.toLowerCase() === "loginid" ||
    roleParam.toLowerCase() === "agent"
      ? "loginId"
      : "email";

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [extension, setExtension] = useState("");
  const [extensionStatus, setExtensionStatus] = useState({
    checking: false,
    inUse: null,
    reason: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fullScreenLoader, setFullScreenLoader] = useState(false);
  const [roles, setRoles] = useState(null);

  const getRouteAfterLogin = (permission) => {
    const allPaths = sidebarSections.map((s) => s.items).flat();
    let path = null;
    for (let i = 0; i < allPaths.length; i++) {
      if (checkPermissionManual(permission, allPaths[i]?.permissions)) {
        path = allPaths[i];
        break;
      }
    }

    return path?.path || null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      loginMode === "loginId" &&
      (extension.length !== 5 ||
        extensionStatus.checking ||
        extensionStatus.inUse !== false)
    ) {
      return;
    }
    setError("");
    setLoading(true);
    try {
      const payload =
        loginMode === "email"
          ? { email, password }
          : { loginId, password, extension };
      const res = await postLogin(payload);

      const token = res?.data?.data?.token;
      if (token) {
        // localStorage.setItem("usertoken", token);
        setTokenToStorage(token)
        if (res.data?.data?.roles && res.data?.data?.roles.length > 1) {
          setRoles(res.data?.data?.roles);
          return;
        }
        const path = getRouteAfterLogin(
          res?.data?.data?.roles?.[0]?.permissions || [],
        );
        // sessionStorage.setItem("usertoken", token);
        console.log("After login path : ", path, {
          permission: res?.data?.data?.roles?.[0]?.permissions || [],
        });
        localStorage.setItem(
          "role",
          JSON.stringify(res?.data?.data?.roles?.[0] || null),
        );
        if (!path) {
          throw new Error(
            t(
              "Ask admin to give some permissions for this role",
              "कृपया व्यवस्थापक से इस भूमिका के लिए अनुमति प्राप्त करें",
            ),
          );
        }
        setTimeout(() => {
          navigate(path);
        }, 0);
      } else {
        throw new Error(t("token not found", "टोकन नहीं मिला"));
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          t("Invalid email or password", "अमान्य ईमेल या पासवर्ड"),
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loginMode !== "loginId" || extension.length !== 5) {
      setExtensionStatus({ checking: false, inUse: null, reason: "" });
      return;
    }

    let cancelled = false;
    setExtensionStatus({ checking: true, inUse: null, reason: "" });

    const timer = setTimeout(async () => {
      try {
        const res = await checkExtension(extension);
        if (cancelled) return;
        console.log("Extension check:", res?.data);
        const extData = res?.data?.data;
        setExtensionStatus({
          checking: false,
          inUse: extData?.inUse ?? true,
          reason: extData?.reason || res?.data?.message || "",
        });
      } catch (err) {
        if (cancelled) return;
        setExtensionStatus({
          checking: false,
          inUse: true,
          reason:
            err?.response?.data?.message ||
            err?.message ||
            t("Failed to check extension", "एक्सटेंशन की जांच विफल रही"),
        });
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [extension, loginMode, t]);

  useEffect(() => {
    let timer = null;
    const token =getTokenFromStorage();
    let preSelectedRole = localStorage.getItem("role");
    try {
      if (preSelectedRole) {
        preSelectedRole = JSON.parse(preSelectedRole);
      }
    } catch (_) {
      preSelectedRole = null;
    }
    if (!!token) {
      console.log("Login profile");
      setFullScreenLoader(true);
      getProfile()
        .then((res) => {
          const path = getRouteAfterLogin(
            preSelectedRole?.permissions ||
              res?.data?.data?.role?.permissions ||
              [],
          );
          setFullScreenLoader(false);
          console.log("After login path : ", path);
          if (!path) {
            throw new Error(
              t(
                "Ask admin to give some permissions for this role",
                "कृपया व्यवस्थापक से इस भूमिका के लिए अनुमति प्राप्त करें",
              ),
            );
          }
          timer = setTimeout(() => {
            navigate(path);
          }, 0);
        })
        .catch((err) => {
          console.error("Failed to auto-login from profile API: ", err);
          setFullScreenLoader(false);
        });
    }
    return () => clearTimeout(timer);
  }, [navigate]);

  function handleSelectRole(r) {
    localStorage.setItem("role", JSON.stringify(r));
    const path = getRouteAfterLogin(r?.permissions || []);
    console.log({ path, r });
    if (path) {
      setTimeout(() => {
        navigate(path);
      }, 0);
    } else {
      setError(
        t(
          "Ask admin to give some permissions for this role",
          "कृपया व्यवस्थापक से इस भूमिका के लिए अनुमति प्राप्त करें",
        ),
      );
    }
  }

  if (!!roles) {
    return (
      <AuthLayout
        isLightOnly
        icon={LogIn}
        title={t("Sahyog Helpline Portal", "सहयोग हेल्पलाइन पोर्टल")}
        subtitle={t("Log in to your account", "अपने खाते में लॉग इन करें")}
        footer={null}
      >
        <div className="w-full">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium">
              {error}
            </div>
          )}

          <RolesList roles={roles} onSelectRole={handleSelectRole} />
          <Button
            onClick={() => {
              setRoles(null);
              setError("");
            }}
            className={"w-full mt-4"}
          >
            Back to login
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      isLightOnly
      icon={LogIn}
      title={t("Sahyog Helpline Portal", "सहयोग हेल्पलाइन पोर्टल")}
      subtitle={
        loginMode === "email"
          ? t("Enter your user id to login", "अपना यूजर पता दर्ज करें")
          : t("Enter your user id to login", "अपने यूजर आईडी डालें")
      }
      footer={null}
    >
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 ">
        {loginMode === "email" ? (
          <div className="space-y-2">
            <Label htmlFor="email">{t("Email Address", "ईमेल पता")}</Label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoFocus
                placeholder={t("you@bihar.gov.in", "you@bihar.gov.in")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 light-only"
                required
                
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="loginId">{t("User ID", "यूज़र आईडी")}</Label>
            <div className="relative">
              <User
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="loginId"
                type="text"
                autoComplete="username"
                autoFocus
                placeholder={t(
                  "Enter your User ID",
                  "अपनी यूज़र आईडी दर्ज करें",
                )}
                value={loginId}
                onChange={(e) =>
                  setLoginId((e.target.value || "").toUpperCase())
                }
                className="pl-10 h-12 light-only"
                required
              />
            </div>
          </div>
        )}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">{t("Password", "पासवर्ड")}</Label>
          </div>
          <div className="relative">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10 h-12 light-only"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        {loginMode === "loginId" && (
          <div className="space-y-2">
            <Label htmlFor="extension">{t("Extension", "एक्सटेंशन")}</Label>
            <div className="relative">
              <Phone
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="extension"
                name="extension"
                type="text"
                inputMode="numeric"
                maxLength={5}
                placeholder={t(
                  "Enter 5-digit extension",
                  "5 अंकों का एक्सटेंशन दर्ज करें",
                )}
                value={extension}
                onChange={(e) => {
                  const numericVal = (e.target.value || "")
                    .replace(/\D/g, "")
                    .slice(0, 5);
                  setExtension(numericVal);
                }}
                className="pl-10 h-12 light-only"
                required
              />
            </div>
            {extensionStatus.checking && (
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                {t("Checking extension availability...", "एक्सटेंशन की जांच हो रही है...")}
              </p>
            )}
            {!extensionStatus.checking && extensionStatus.reason && (
              <p
                className={`text-xs font-medium ${
                  extensionStatus.inUse === false
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-destructive"
                }`}
              >
                {extensionStatus.reason}
              </p>
            )}
          </div>
        )}
        <Button
          type="submit"
          className="w-full h-12 font-medium cursor-pointer"
          disabled={
            loading ||
            (loginMode === "loginId" &&
              (extension.length !== 5 ||
                extensionStatus.checking ||
                extensionStatus.inUse !== false))
          }
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {t("Logging in...", "लॉगिन हो रहा है...")}
            </>
          ) : (
            t("Login", "लॉग इन करें")
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}
