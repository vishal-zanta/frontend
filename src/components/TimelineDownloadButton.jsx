import React, { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { downloadTimelinePdf } from "@/utils/timelinePdf";
import { getErrorToast } from "@/utils/helpers";

export default function TimelineDownloadButton({
  targetRef,
  complaintId,
  title,
  className = "",
}) {
  const { t } = useLanguage();
  const [exporting, setExporting] = useState(false);

  const handleDownload = async () => {
    if (!targetRef?.current || exporting) return;
    setExporting(true);
    try {
      await downloadTimelinePdf({
        containerEl: targetRef.current,
        complaintId: complaintId || "complaint",
        title: title || "Complaint Timeline",
      });
    } catch (err) {
      console.error("Timeline PDF generation failed:", err);
      getErrorToast(
        t(
          "Failed to generate timeline PDF",
          "समयरेखा PDF बनाने में विफल",
        ),
      );
    } finally {
      setExporting(false);
    }
  };

  const label = t("Download Timeline PDF", "समयरेखा PDF डाउनलोड करें");

  return (
    <Button
      type="button"
      size="icon"
      variant="outline"
      onClick={handleDownload}
      disabled={exporting}
      title={label}
      aria-label={label}
      className={`no-print h-7 w-7 shrink-0 cursor-pointer border-border hover:bg-muted ${className}`}
    >
      {exporting ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
      ) : (
        <FileDown className="w-3.5 h-3.5 text-primary" />
      )}
    </Button>
  );
}
