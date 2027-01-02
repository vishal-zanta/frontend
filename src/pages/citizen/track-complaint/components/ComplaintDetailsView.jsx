import React, { useState, useMemo, useRef } from "react";
import ComplaintTimeline from "@/components/ComplaintTimeline";
import TimelineDownloadButton from "@/components/TimelineDownloadButton";
import ComplaintFeedback from "./ComplaintFeedback";
import { feedbackStatus } from "@/utils/constants";
import {
  ComplaintHeaderSection,
  ComplaintPermanentAddress,
  ComplaintCorrespondenceAddress,
  ComplaintLocationDetails,
  ComplaintImpactVulnerability,
  ComplaintEvidenceSection,
  ComplaintReopenDialog,
} from "./viewComponents";

export default function ComplaintDetailsView({ complaint, t, onPrint }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const timelineRef = useRef(null);

  const filedDateVal = complaint?.updatedAt;

  const isWithin7Days = useMemo(() => {
    if (!filedDateVal) return false;
    const filedDate = new Date(filedDateVal);
    if (isNaN(filedDate.getTime())) return false;
    const diffTime = Date.now() - filedDate.getTime();
    return diffTime >= 0 && diffTime <= 7 * 24 * 60 * 60 * 1000;
  }, [filedDateVal]);

  const canReopen = Boolean(
    complaint?.status &&
      ["CLOSED", "RESOLVED"].includes(complaint.status) &&
      isWithin7Days &&
      (complaint?._id || complaint?.id) &&
      (complaint?.rating || complaint?.feedbackText),
  );

  if (!complaint) return null;

  const citizenInfo = complaint.citizenInfo || {};
  const permAddr = citizenInfo.address || {};
  const corrAddr = complaint.address || {};
  const loc = complaint.location || {};

  return (
    <div className="print-area space-y-6">
      <div className="bg-card rounded-xl border border-border p-4 sm:p-6">
        <ComplaintHeaderSection
          complaint={complaint}
          t={t}
          onPrint={onPrint}
          canReopen={canReopen}
          onOpenReopenDialog={() => setIsDialogOpen(true)}
        />

        <ComplaintPermanentAddress address={permAddr} t={t} />

        <ComplaintCorrespondenceAddress address={corrAddr} t={t} />

        <ComplaintLocationDetails location={loc} t={t} />

        <ComplaintImpactVulnerability impact={complaint.impact} t={t} />

        <ComplaintEvidenceSection complaint={complaint} t={t} />

        {complaint?.status &&
          (feedbackStatus.includes(complaint.status.toString()) ||
            complaint?.rating) && (
            <ComplaintFeedback
              complaintId={complaint?._id}
              existingRating={complaint?.rating}
              detailedRating={complaint?.detailedRating}
              existingFeedback={complaint?.feedbackText}
              isWithin7Days={isWithin7Days}
              t={t}
            />
          )}

        {complaint.deptTransfer && (
          <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-lg text-sm text-amber-800 dark:text-amber-200">
            {t("Department Transfer", "विभागीय स्थानांतरण")}:{" "}
            {t(
              "This complaint involves multiple departments",
              "यह शिकायत कई विभागों की है",
            )}{" "}
            - {complaint.deptTransfer.join(" + ")}
          </div>
        )}
      </div>

      {complaint.timeline && complaint.timeline.length > 0 && (
        <div className="bg-card rounded-xl border border-border p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="font-bold text-foreground">
              {t("End to End Complaint Lifecycle", "शिकायत का संपूर्ण जीवनचक्र")}
            </h3>
            <TimelineDownloadButton
              targetRef={timelineRef}
              complaintId={
                complaint.grievanceId || complaint.id || complaint._id
              }
            />
          </div>
          <div ref={timelineRef}>
            <ComplaintTimeline events={complaint.timeline} t={t} />
          </div>
        </div>
      )}

      {(complaint?._id || complaint?.id) && (
        <ComplaintReopenDialog
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          complaintId={complaint?._id || complaint?.id}
          t={t}
        />
      )}
    </div>
  );
}
