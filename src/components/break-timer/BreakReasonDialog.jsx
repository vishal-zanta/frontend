import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Coffee, Loader2, RefreshCw } from "lucide-react";
import { getBreakReasons } from "@/api/breaks.api";
import { useLanguage } from "@/context/LanguageContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function BreakReasonDialog({
  open,
  onOpenChange,
  onSelectReason,
  isStarting,
  selectedReasonName,
}) {
  const { t } = useLanguage();

  const {
    data: reasonsResponse,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["breakReasons"],
    queryFn: getBreakReasons,
    enabled: open,
    staleTime: 0,
    refetchOnMount: "always",
  });

  const rawReasons =
    reasonsResponse?.data?.data ?? reasonsResponse?.data ?? [];
  const reasons = Array.isArray(rawReasons) ? rawReasons : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md z-[9999]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Coffee className="w-5 h-5 text-amber-500" />
            <span>{t("Select Break Reason", "ब्रेक का कारण चुनें")}</span>
          </DialogTitle>
          <DialogDescription>
            {t(
              "Choose a reason below to start your break.",
              "अपना ब्रेक शुरू करने के लिए नीचे से एक कारण चुनें।",
            )}
          </DialogDescription>
        </DialogHeader>

        {isLoading || (isFetching && reasons.length === 0) ? (
          <div className="py-8 flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin text-amber-500" />
            <span>{t("Loading break reasons...", "ब्रेक के कारण लोड हो रहे हैं...")}</span>
          </div>
        ) : isError ? (
          <div className="py-6 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-destructive">
              {t(
                "Failed to load break reasons.",
                "ब्रेक के कारण लोड करने में विफल।",
              )}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {t("Retry", "पुनः प्रयास करें")}
            </Button>
          </div>
        ) : reasons.length === 0 ? (
          <div className="py-6 text-center text-sm text-muted-foreground">
            {t("No break reasons available.", "कोई ब्रेक कारण उपलब्ध नहीं है।")}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 pt-1">
            {reasons.map((reason) => {
              const label = reason?.name || reason?.breakReason || String(reason);
              const isItemPending =
                isStarting && selectedReasonName === label;

              return (
                <button
                  key={reason?.code ?? label}
                  type="button"
                  disabled={isStarting}
                  onClick={() => onSelectReason(reason)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-border bg-card hover:bg-amber-500/10 hover:border-amber-500/40 text-left text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>{label}</span>
                  </div>
                  {isItemPending && (
                    <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
