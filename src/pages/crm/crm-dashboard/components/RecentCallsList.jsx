import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { ComplaintId, CallId } from "@/components/ComplaintDetailDialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getCalls } from "@/api/calling.api";
import { getErrorToast } from "@/utils/helpers";
import CallDetailDialog from "../../call-history-log/components/CallDetailDialog";

export default function RecentCallsList({ calls, isLoading = false, t }) {
  const [selectedCall, setSelectedCall] = useState(null);
  const [loadingCallId, setLoadingCallId] = useState(null);

  const handleRowClick = async (call) => {
    const searchId = call?.id || call?.callId;
    if (!searchId || loadingCallId) return;

    setLoadingCallId(searchId);
    try {
      const res = await getCalls({ page: 1, limit: 1, search: searchId });
      const callDoc = res?.data?.data?.docs?.[0];
      if (callDoc) {
        setSelectedCall(callDoc);
      } else {
        getErrorToast(t("Call details not found", "कॉल विवरण नहीं मिला"));
      }
    } catch (err) {
      getErrorToast(err);
    } finally {
      setLoadingCallId(null);
    }
  };

  return (
    <>
      <div className="bg-card rounded-xl border border-border">
        <div className="px-5 py-3 border-b border-border flex items-center justify-between">
          <h3 className="font-bold text-foreground">
            {t("My Recent Calls", "मेरी हाल की कॉल")}
          </h3>
        </div>
        {isLoading ? (
          <div className="divide-y divide-border">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="px-5 py-3 flex items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-4 w-48" />
                </div>
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            ))}
          </div>
        ) : calls.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-muted-foreground">
            {t("No recent calls found.", "कोई हाल की कॉल नहीं मिली।")}
          </div>
        ) : (
          <div className="divide-y divide-border max-h-[400px] overflow-y-auto scrollbar-thin">
            {calls.map((c, i) => {
              const rowId = c.id || c.callId;
              const isOutbound = c.callType === "Outbound";
              const isRowLoading = loadingCallId === rowId;

              return (
                <div
                  key={rowId || i}
                  onClick={() => handleRowClick(c)}
                  className="px-5 py-3 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <CallId isPopup={false}  id={c.callId || c.id} />
                     
                      {c.callType && (
                        <Badge
                          variant="outline"
                          className={`text-[10px] px-1.5 py-0 ${
                            isOutbound
                              ? "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20"
                              : "bg-primary/10 text-primary border-primary/20"
                          }`}
                        >
                          {isOutbound
                            ? t("Outbound", "आउटबाउंड")
                            : t("Inbound", "इनबाउंड")}
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm">
                      {c.time} • {c.duration} • {c.disposition}
                    </div>
                    {c.complaintId && (
                      <div className="text-xs mt-0.5">
                        Ticket: <ComplaintId id={c.complaintId} />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {isRowLoading && (
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                    )}
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        c.status === "Missed"
                          ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                      }`}
                    >
                      {c.status}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <CallDetailDialog
        call={selectedCall}
        onClose={() => setSelectedCall(null)}
      />
    </>
  );
}
