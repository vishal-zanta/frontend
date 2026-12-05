import React, { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useCall } from "@/context/CallContext";
import { useSockets } from "@/context/SocketContext";
import { useLanguage } from "@/context/LanguageContext";
import { postAgentReady } from "@/api/calling.api";
import { getErrorToast, getSuccessToast } from "@/utils/helpers";
import {
  AlertTriangle,
  Loader2,
  Phone,
  PhoneCall,
  PhoneOff,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const TopCallStatusIcon = ({
  isCCE = false,
  isOnBreak = false,
  isBreakStatusLoaded = false,
  onStatusUpdated,
}) => {
  const { responseData, refetchStatus } = useCall();
  const { reconnect } = useSockets() || {};
  const { t } = useLanguage();
  const [notReadyDismissed, setNotReadyDismissed] = useState(false);

  const avayaStatus =
    responseData?.avayaStatus ??
    responseData?.data?.avayaStatus ??
    responseData;

  const isLoggedIn = Boolean(avayaStatus?.isLoggedIn);
  const state = avayaStatus?.state;
  const normalizedState = String(state || "")
    .toUpperCase()
    .trim()
    .replace(/\s+/g, "_");
  const isNotReady =
    isLoggedIn && (normalizedState === "NOT_READY" || normalizedState === "BREAK");
  const error = avayaStatus?.error;
  const extension = avayaStatus?.extension;
  const agentId = avayaStatus?.agentId;

  const setReadyMutation = useMutation({
    mutationFn: postAgentReady,
    onSuccess: (res) => {
      setNotReadyDismissed(false);
      refetchStatus?.();
      onStatusUpdated?.();
      getSuccessToast(res?.data?.message || t("Status set to Ready", "स्थिति Ready पर सेट हो गई"));
    },
    onError: (err) => {
      getErrorToast(err);
    },
  });

  useEffect(() => {
    if (!isNotReady || isOnBreak) {
      setNotReadyDismissed(false);
    }
  }, [isNotReady, isOnBreak]);

  const showNotReadyPopup =
    isCCE &&
    isBreakStatusLoaded &&
    !isOnBreak &&
    isNotReady &&
    !notReadyDismissed;

  // Determine color and status details according to avaya-status rules
  let colorScheme;
  // console.log({isLoggedIn, avayaStatus})

  if (!isLoggedIn) {
    // 1 & 2 -> Red color, isLoggedIn: false, show error on hover tooltip
    colorScheme = {
      status: "error",
      iconColor: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-500/10 hover:bg-red-500/20",
      borderColor: "border-red-500/30",
      dotColor: "bg-red-500",
      pulse: false,
      Icon: PhoneOff,
      badgeText:  "Logged Out",
      tooltipTitle: "Avaya Not Connected / Logged Out",
      tooltipMessage:
        error ||
        (state === "UNKNOWN"
          ? "Avaya not connected properly"
          : "Agent not logged in and not connected with a softphone"),
    };
  } else if (state === "READY_FREE") {
    // Green: isLoggedIn is true and state == "READY_FREE"
    colorScheme = {
      status: "ready",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-500/10 hover:bg-emerald-500/20",
      borderColor: "border-emerald-500/30",
      dotColor: "bg-emerald-500",
      pulse: true,
      Icon: PhoneCall,
      badgeText: "Ready",
      tooltipTitle: "Avaya Connected & Ready",
      tooltipMessage: "Avaya OK with fully connected",
    };
  } else {
    // Yellow: isLoggedIn is true and state != "READY_FREE"
    colorScheme = {
      status: "warning",
      iconColor: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-500/10 hover:bg-amber-500/20",
      borderColor: "border-amber-500/30",
      dotColor: "bg-amber-500",
      pulse: false,
      Icon: Phone,
      badgeText:
        state === "LOGGED_OUT"
          ? "Logged Out"
          : String(state || "In Call")
              .split("_")
              .join(" ")
              .toLowerCase(),
      tooltipTitle: "Avaya Warning",
      tooltipMessage:
        state === "LOGGED_OUT"
          ? "Agent is Logged Out"
          : `Agent State: ${state || "Not Ready"}`,
    };
  }

  const prevBadgeTextRef = useRef(colorScheme.badgeText);

  useEffect(() => {
    const prevText = prevBadgeTextRef.current;
    const currentText = colorScheme.badgeText;

    if (
      prevText?.toLowerCase() === "logged out" &&
      currentText?.toLowerCase() === "ready"
    ) {
      reconnect?.();
    }

    prevBadgeTextRef.current = currentText;
  }, [colorScheme.badgeText, reconnect]);

  return (
    <>
      <TooltipProvider delayDuration={150}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => {
                if (isCCE && isBreakStatusLoaded && !isOnBreak && isNotReady) {
                  setNotReadyDismissed(false);
                }
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border transition-all cursor-pointer ${colorScheme.bgColor} ${colorScheme.borderColor}`}
              aria-label={colorScheme.tooltipTitle}
            >
              {/* <span className="relative flex h-2 w-2">
                {colorScheme.pulse && (
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${colorScheme.dotColor}`}
                  />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${colorScheme.dotColor}`}
                />
              </span> */}

              <colorScheme.Icon className={`w-3.5 h-3.5 ${colorScheme.iconColor} `} />

              <span
                className={`hidden sm:inline font-semibold capitalize ${colorScheme.iconColor}`}
              >
                {colorScheme.badgeText}
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent
            side="bottom"
            align="end"
            className="max-w-xs p-3 text-xs bg-slate-900 text-slate-100 dark:bg-slate-800 border border-slate-700 shadow-xl rounded-lg space-y-1.5 z-[99999]"
          >
            <div className="font-semibold flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${colorScheme.dotColor}`} />
              <span>{colorScheme.tooltipTitle}</span>
            </div>

            <p className="text-slate-300 text-[11px] leading-relaxed">
              {colorScheme.tooltipMessage}
            </p>

            {(agentId || error) && (
              <div className="pt-1.5 mt-1 border-t border-slate-700/80 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-400 font-mono">
                {agentId && <span>Agent: {agentId}</span>}
                {error && (
                  <span className="text-red-400 truncate max-w-full">
                    Error: {error}
                  </span>
                )}
              </div>
            )}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {showNotReadyPopup && (
        <div
          role="alertdialog"
          aria-labelledby="not-ready-popup-title"
          aria-describedby="not-ready-popup-desc"
          className="fixed top-16 right-4 z-[9990] w-80 rounded-xl border border-amber-500/50 bg-background p-4 shadow-2xl animate-in fade-in slide-in-from-top-2"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <h4
                  id="not-ready-popup-title"
                  className="text-sm font-semibold text-foreground"
                >
                  {t("Status: Not Ready", "स्थिति: नॉट रेडी")}
                </h4>
                <button
                  type="button"
                  onClick={() => setNotReadyDismissed(true)}
                  className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  aria-label={t("Dismiss", "बंद करें")}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p
                id="not-ready-popup-desc"
                className="text-xs text-muted-foreground leading-relaxed"
              >
                {t(
                  "Your status is Not Ready, so you will not be able to get calls. Please set your status to Ready.",
                  "आपकी स्थिति Not Ready है, इसलिए आपको कॉल नहीं मिल पाएंगे। कृपया अपनी स्थिति Ready करें।",
                )}
              </p>
              <div className="pt-1.5 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setNotReadyDismissed(true)}
                  className="h-7 px-2.5 text-xs"
                >
                  {t("Dismiss", "बंद करें")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setReadyMutation.mutate()}
                  disabled={setReadyMutation.isPending}
                  className="h-7 px-3 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {setReadyMutation.isPending && (
                    <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
                  )}
                  {t("Do Ready", "Ready करें")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TopCallStatusIcon;
