import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import ExportButton from "@/components/ExportButton";
import { OfficerId } from "@/components/ComplaintDetailDialog";
import EditDialog from "@/components/EditDialog";
import SearchDebounced from "@/components/debounced/SearchDebounced";
import AgentCallingMetricsDialogBody from "./AgentCallingMetricsDialogBody";
import { useLanguage } from "@/context/LanguageContext";

export const HELPDESK_AGENTS = [
  {
    name: "Priya Sharma",
    nameHindi: "प्रिया शर्मा",
    id: "cce-001",
    status: "On Call",
    calls: 42,
    resolved: 38,
    avgTalk: "4m 12s",
    csat: 4.5,
    shift: "Morning",
  },
  {
    name: "Amit Verma",
    nameHindi: "अमित वर्मा",
    id: "cce-002",
    status: "Available",
    calls: 38,
    resolved: 35,
    avgTalk: "3m 55s",
    csat: 4.3,
    shift: "Morning",
  },
  {
    name: "Neha Singh",
    nameHindi: "नेहा सिंह",
    id: "cce-003",
    status: "On Call",
    calls: 35,
    resolved: 32,
    avgTalk: "4m 28s",
    csat: 4.4,
    shift: "Morning",
  },
  {
    name: "Rohit Kumar",
    nameHindi: "रोहित कुमार",
    id: "cce-004",
    status: "Break",
    calls: 28,
    resolved: 25,
    avgTalk: "5m 02s",
    csat: 4.1,
    shift: "Afternoon",
  },
  {
    name: "Sneha Gupta",
    nameHindi: "स्नेहा गुप्ता",
    id: "cce-005",
    status: "Available",
    calls: 12,
    resolved: 10,
    avgTalk: "4m 15s",
    csat: 4.6,
    shift: "Full Day",
  },
  {
    name: "Manish Tiwari",
    nameHindi: "मनीष तिवारी",
    id: "cce-006",
    status: "Offline",
    calls: 0,
    resolved: 0,
    avgTalk: "-",
    csat: 0,
    shift: "Night",
  },
  {
    name: "Kavita Kumari",
    nameHindi: "कविता कुमारी",
    id: "cce-007",
    status: "On Call",
    calls: 31,
    resolved: 28,
    avgTalk: "3m 45s",
    csat: 4.5,
    shift: "Morning",
  },
  {
    name: "Deepak Yadav",
    nameHindi: "दीपक यादव",
    id: "cce-008",
    status: "Available",
    calls: 26,
    resolved: 24,
    avgTalk: "4m 30s",
    csat: 4.2,
    shift: "Afternoon",
  },
  {
    name: "Anita Singh",
    nameHindi: "अनीता सिंह",
    id: "cce-009",
    status: "On Call",
    calls: 29,
    resolved: 26,
    avgTalk: "4m 10s",
    csat: 4.4,
    shift: "Afternoon",
  },
  {
    name: "Vikash Prasad",
    nameHindi : "विकाश प्रसाद",
    id: "cce-010",
    status: "Available",
    calls: 22,
    resolved: 20,
    avgTalk: "3m 50s",
    csat: 4.3,
    shift: "Night",
  },
];

export default function HelpdeskAgentStatusBoard({ agents = HELPDESK_AGENTS }) {
  const { t } = useLanguage();
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [search, setSearch] = useState("");

  const filteredAgents = agents.filter((a) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      a.name?.toLowerCase().includes(q) ||
      a.id?.toLowerCase().includes(q) ||
      a.status?.toLowerCase().includes(q) ||
      a.shift?.toLowerCase().includes(q)
    );
  });

  const getStatusText = (status) => {
    switch (status) {
      case "Available":
        return t("Available", "उपलब्ध");
      case "On Call":
        return t("On Call", "कॉल पर");
      case "Break":
        return t("Break", "ब्रेक");
      case "Offline":
        return t("Offline", "ऑफ़लाइन");
      default:
        return status;
    }
  };

  const getShiftText = (shift) => {
    switch (shift) {
      case "Morning":
        return t("Morning", "सुबह");
      case "Afternoon":
        return t("Afternoon", "दोपहर");
      case "Full Day":
        return t("Full Day", "पूरा दिन");
      case "Night":
        return t("Night", "रात");
      default:
        return shift;
    }
  };

  return (
    <>
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-foreground shrink-0">
            {t("Live Agent Availability", "लाइव एजेंट उपलब्धता")}
          </h3>
          <div className="flex items-center gap-2">
            <SearchDebounced
              handleDebouncedChange={setSearch}
              initialValue={search}
              placeholder={t("Search agent...", "एजेंट खोजें...")}
              className="w-full sm:w-60"
              inputClassName="h-9 text-xs"
              delay={300}
            />
            <ExportButton
              data={filteredAgents}
              columns={[
                { key: "name", label: t("Agent", "एजेंट") },
                { key: "status", label: t("Status", "स्थिति") },
                { key: "calls", label: t("Calls", "कॉल") },
                { key: "resolved", label: t("Resolved", "निराकृत") },
                { key: "avgTalk", label: t("Avg Talk", "औसत बात") },
                { key: "csat", label: t("CSAT", "नागरिक संतुष्टि दर") },
                { key: "shift", label: t("Shift", "शिफ्ट") },
              ]}
              filename="helpdesk_agent_status"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">{t("Agent", "एजेंट")}</th>
                <th className="px-4 py-2 font-medium">{t("ID", "आईडी")}</th>
                <th className="px-4 py-2 font-medium">{t("Status", "स्थिति")}</th>
                <th className="px-4 py-2 font-medium">{t("Calls", "कॉल")}</th>
                <th className="px-4 py-2 font-medium">{t("Resolved", "निराकृत")}</th>
                <th className="px-4 py-2 font-medium">{t("Avg Talk", "औसत बात")}</th>
                <th className="px-4 py-2 font-medium">{t("Rating", "रेटिंग")}</th>
                <th className="px-4 py-2 font-medium">{t("Shift", "शिफ्ट")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAgents.map((a, i) => (
                <tr key={i} className="hover:bg-muted/30">
                  <td
                    className="px-4 py-2.5 font-medium text-primary hover:underline cursor-pointer"
                    onClick={() => setSelectedAgent(a)}
                  >
                    {t(a.name, a.nameHindi || a.name)}
                  </td>
                  <td className="px-4 py-2.5">
                    <OfficerId id={a.id} />
                  </td>
                  <td className="px-4 py-2.5">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        a.status === "Available"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : a.status === "On Call"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : a.status === "Break"
                              ? "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                              : "bg-muted/50 text-muted-foreground"
                      }`}
                    >
                      {getStatusText(a.status)}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5">{a.calls}</td>
                  <td className="px-4 py-2.5 text-emerald-600">{a.resolved}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {a.avgTalk}
                  </td>
                  <td className="px-4 py-2.5 text-amber-600 font-medium">
                    ★ {a.csat}/5
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {getShiftText(a.shift)}
                  </td>
                </tr>
              ))}
              {filteredAgents.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-6 text-sm text-muted-foreground"
                  >
                    {t("No agents found.", "कोई एजेंट नहीं मिला।")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAgent && (
        <EditDialog
          title={`Agent Calling Performance - ${selectedAgent.name}`}
          onClose={() => setSelectedAgent(null)}
          isHideFooter={true}
        >
          <AgentCallingMetricsDialogBody agent={selectedAgent} />
        </EditDialog>
      )}
    </>
  );
}

