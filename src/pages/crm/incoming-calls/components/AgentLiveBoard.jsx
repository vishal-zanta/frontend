import React, { useState } from "react";
import moment from "moment";
import { Users, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import EditDialog from "@/components/EditDialog";
import { useLanguage } from "@/context/LanguageContext";
import { useGetAgentLiveStatus, useGetSupervisorTeam } from "../../query";

export const STATUS_LABEL_STYLES = {
  Available: {
    badge:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    card: "border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/20",
  },
  "On Call": {
    badge:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    card: "border-amber-500/20 bg-amber-500/5 dark:bg-amber-950/20",
  },
  Break: {
    badge:
      "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    card: "border-purple-500/20 bg-purple-500/5 dark:bg-purple-950/20",
  },
  "Not Available (Avaya Disconnected)": {
    text: "Not Available",
    badge:
      "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    card: "border-orange-500/20 bg-orange-500/5 dark:bg-orange-950/20",
  },
  Offline: {
    badge: "bg-muted/50 text-muted-foreground border-border",
    card: "border-border bg-muted/40",
  },
};

const DEFAULT_STATUS_STYLE = {
  badge: "bg-muted/50 text-muted-foreground border-border",
  card: "border-border bg-muted/40",
};

const getStatusStyle = (statusLabel = "") =>
  STATUS_LABEL_STYLES[statusLabel] || DEFAULT_STATUS_STYLE;

function AgentLiveStatusDialog({ agent, onClose, t }) {
  const {
    data: liveStatusData,
    isLoading,
    isError,
    error,
  } = useGetAgentLiveStatus(agent?.extension);

  const status = liveStatusData?.data?.data;

  const formatTimestamp = (ts) => {
    if (!ts) return "-";
    return moment(ts).isValid()
      ? moment(ts).format("DD MMM YYYY, hh:mm A")
      : ts;
  };

  const fields = status
    ? [
        {
          label: t("Agent ID", "एजेंट आईडी"),
          value: status.agentId || agent.extension || "-",
        },
        {
          label: t("Extension", "एक्सटेंशन"),
          value: status.extension || "-",
        },
        {
          label: t("Call Status", "कॉल स्थिति"),
          value: status.callStatus || "-",
        },
        {
          label: t("Active Call", "सक्रिय कॉल"),
          value: status.hasActiveCall ? t("Yes", "हाँ") : t("No", "नहीं"),
        },
        {
          label: t("Current Duration", "वर्तमान अवधि"),
          value: status.currentDuration || "00:00",
        },
        {
          label: t("Last Call Duration", "पिछली कॉल अवधि"),
          value: `${status.lastCallDuration ?? 0}s`,
        },
        {
          label: t("Caller ID", "कॉलर आईडी"),
          value: status.callerId || "-",
        },
        {
          label: t("Called ID", "कॉल्ड आईडी"),
          value: status.calledId || "-",
        },
        {
          label: t("Time in State", "स्थिति में समय"),
          value: `${status.timeInCurrentStateSeconds ?? 0}s`,
        },
        {
          label: t("Reason", "कारण"),
          value: status.reason || "-",
        },
        {
          label: t("Since", "कब से"),
          value: formatTimestamp(status.since),
        },
        {
          label: t("Updated At", "अपडेट समय"),
          value: formatTimestamp(status.updatedAt),
        },
      ]
    : [];

  return (
    <EditDialog
      title={`${agent.name} — ${t("Live Status", "लाइव स्थिति")}`}
      onClose={onClose}
      isHideFooter={true}
      bodyClassname="max-w-lg"
    >
      <div className="pb-5 space-y-4">
        {!agent.extension ? (
          <p className="text-sm text-muted-foreground">
            {t(
              "No extension assigned to this agent.",
              "इस एजेंट को कोई एक्सटेंशन आवंटित नहीं है।",
            )}
          </p>
        ) : isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground py-4">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>
              {t("Loading live status...", "लाइव स्थिति लोड हो रही है...")}
            </span>
          </div>
        ) : isError ? (
          <p className="text-sm text-destructive">
            {error?.response?.data?.message ||
              error?.message ||
              t("Failed to load live status.", "लाइव स्थिति लोड करने में विफल।")}
          </p>
        ) : !status ? (
          <p className="text-sm text-muted-foreground">
            {t("No live status data available.", "कोई लाइव स्थिति डेटा उपलब्ध नहीं है।")}
          </p>
        ) : (
          <>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs font-semibold">
                {status.state || "UNKNOWN"}
              </Badge>
              <Badge
                variant="outline"
                className={`text-xs ${
                  status.isLoggedIn
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                    : "bg-muted/50 text-muted-foreground border-border"
                }`}
              >
                {status.isLoggedIn
                  ? t("Logged In", "लॉग इन")
                  : t("Logged Out", "लॉग आउट")}
              </Badge>
              {status.isHeld && (
                <Badge variant="outline" className="text-xs">
                  {t("Held", "होल्ड")}
                </Badge>
              )}
              {status.isMuted && (
                <Badge variant="outline" className="text-xs">
                  {t("Muted", "म्यूट")}
                </Badge>
              )}
              {status.isConsulting && (
                <Badge variant="outline" className="text-xs">
                  {t("Consulting", "परामर्श")}
                </Badge>
              )}
              {status.isConference && (
                <Badge variant="outline" className="text-xs">
                  {t("Conference", "कॉन्फ्रेंस")}
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 bg-muted/30 border border-border rounded-xl p-3">
              {fields.map((field) => (
                <div key={field.label} className="space-y-0.5">
                  <div className="text-[11px] text-muted-foreground">
                    {field.label}
                  </div>
                  <div className="text-xs font-medium text-foreground break-words">
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </EditDialog>
  );
}

export default function AgentLiveBoard() {
  const { t } = useLanguage();
  const [selectedAgent, setSelectedAgent] = useState(null);
  const { data: supervisorTeamData, isLoading } = useGetSupervisorTeam();

  const agents = supervisorTeamData?.data?.data?.agents || [];

  return (
    <>
      <div className="bg-card rounded-xl border border-border">
        <div className="px-5 py-3 border-b border-border flex items-center gap-2">
          <Users className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-bold text-foreground">
            {t("Agent Board - Live Status", "एजेंट बोर्ड - लाइव स्थिति")}
          </h3>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border p-3 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <Skeleton className="w-9 h-9 rounded-full shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-2.5 w-20" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-20 rounded-full" />
                  <Skeleton className="h-3 w-12" />
                </div>
              </div>
            ))}
          </div>
        ) : agents.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-muted-foreground">
            {t("No agents found.", "कोई एजेंट नहीं मिला।")}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4">
            {agents.map((agent) => {
              const initials = (agent.name || "")
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              const label = agent.statusLabel || agent.status || "Offline";
              const statusStyle = getStatusStyle(label);
              const callsCount =
                agent.todayCallsCount ?? agent.todayCallCount ?? 0;

              return (
                <div
                  key={agent.id || agent._id}
                  onClick={() => setSelectedAgent(agent)}
                  className={`rounded-xl border p-3 cursor-pointer transition-shadow hover:shadow-md ${statusStyle.card}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {initials || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">
                        {agent.name}
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate">
                        {agent.role}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className={`text-[10px] truncate ${statusStyle.badge}`}
                    >
                      {statusStyle?.text ??  label}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground shrink-0">
                      {callsCount} {t("calls", "कॉल")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedAgent && (
        <AgentLiveStatusDialog
          agent={selectedAgent}
          onClose={() => setSelectedAgent(null)}
          t={t}
        />
      )}
    </>
  );
}
