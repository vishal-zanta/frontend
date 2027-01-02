import React, { useEffect, useState } from "react";
import { Rating } from "@/components/reui/rating";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  postCitizenComplaintFeedback,
  resolveCitizenComplaint,
  reopenCitizenComplaint,
} from "@/api/citizenComplaint.api";
import { getErrorToast, getSuccessToast } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MessageSquare, Send, CheckCircle2, RotateCcw } from "lucide-react";

const FEEDBACK_METRICS = [
  {
    key: "easeOfRegistering",
    en: "Ease of registering grievance",
    hi: "शिकायत दर्ज करने की सरलता",
  },
  {
    key: "portalUserFriendliness",
    en: "User-friendliness of the portal",
    hi: "पोर्टल का उपयोग करने में आसानी",
  },
  {
    key: "processingTime",
    en: "Time taken to process grievance",
    hi: "शिकायत निस्तारण में लगा समय",
  },
  {
    key: "communicationAndUpdates",
    en: "Communication and grievance status updates",
    hi: "संवाद और शिकायत की स्थिति का अपडेट",
  },
  {
    key: "actionTakenForResolution",
    en: "Action taken for grievance resolution",
    hi: "शिकायत समाधान के लिए की गई कार्रवाई",
  },
  {
    key: "overallSatisfaction",
    en: "Overall satisfaction with Sahyog Portal",
    hi: "सहयोग पोर्टल से समग्र संतुष्टि",
  },
];

const getInitialRatings = (existingRating) => {
  const obj =
    typeof existingRating === "object" && existingRating !== null
      ? existingRating
      : {};
  return {
    easeOfRegistering: obj.easeOfRegistering || 0,
    portalUserFriendliness: obj.portalUserFriendliness || 0,
    processingTime: obj.processingTime || 0,
    communicationAndUpdates: obj.communicationAndUpdates || 0,
    actionTakenForResolution: obj.actionTakenForResolution || 0,
    overallSatisfaction: obj.overallSatisfaction || 0,
  };
};

const ComplaintFeedback = ({
  complaintId,
  existingRating,
  detailedRating,
  existingFeedback,
  t: propT,
  setSelected,
  isWithin7Days = false,
}) => {
  const languageContext = useLanguage();
  const t = propT || languageContext?.t || ((en) => en);
  const queryClient = useQueryClient();
  const [ratings, setRatings] = useState(() =>
    getInitialRatings(existingRating),
  );
  const [feedback, setFeedback] = useState(existingFeedback || "");
  const [statusAction, setStatusAction] = useState("RESOLVED");
  const [reason, setReason] = useState("");

  const ratingLabels = {
    1: t("Poor", "खराब"),
    2: t("Fair", "औसत"),
    3: t("Good", "अच्छा"),
    4: t("Very Good", "बहुत अच्छा"),
    5: t("Excellent", "उत्कृष्ट"),
  };

  const isAlreadySubmitted =
    (typeof existingRating === "number" && existingRating > 0) ||
    (typeof existingRating === "object" &&
      existingRating !== null &&
      Object.values(existingRating).some(
        (v) => typeof v === "number" && v > 0,
      )) ||
    (typeof detailedRating === "object" &&
      detailedRating !== null &&
      FEEDBACK_METRICS.some((m) => (detailedRating[m.key] || 0) > 0));

  const allRated = FEEDBACK_METRICS.every((m) => ratings[m.key] > 0);

  const mutation = useMutation({
    mutationFn: async () => {
      await postCitizenComplaintFeedback({
        id: complaintId,
        data: {
          easeOfRegistering: ratings.easeOfRegistering,
          portalUserFriendliness: ratings.portalUserFriendliness,
          processingTime: ratings.processingTime,
          communicationAndUpdates: ratings.communicationAndUpdates,
          actionTakenForResolution: ratings.actionTakenForResolution,
          overallSatisfaction: ratings.overallSatisfaction,
          feedbackText: feedback,
        },
      });

      if (statusAction === "RESOLVED") {
        await resolveCitizenComplaint({
          id: complaintId,
          data: { remarks: reason },
        });
      } else if (statusAction === "REOPEN") {
        await reopenCitizenComplaint({
          id: complaintId,
          data: { reOpenReason: reason },
        });
      }
    },
    onSuccess: () => {
      getSuccessToast(
        statusAction === "RESOLVED"
          ? t(
              "Feedback submitted and complaint marked as resolved",
              "प्रतिक्रिया सबमिट की गई और शिकायत का समाधान चिह्नित किया गया",
            )
          : t(
              "Feedback submitted and complaint reopened successfully",
              "प्रतिक्रिया सबमिट की गई और शिकायत सफलतापूर्वक पुनः खोल दी गई",
            ),
      );
      queryClient.invalidateQueries({ queryKey: ["grievance"] });
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
      setSelected &&
        setSelected((prev) => ({
          ...prev,
          rating: ratings.overallSatisfaction,
          detailedRating: ratings,
          feedbackText: feedback,
          status: statusAction === "RESOLVED" ? "RESOLVED" : "REOPENED",
        }));
    },
    onError: (err) => {
      getErrorToast(err);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!allRated) {
      getErrorToast({
        message: t(
          "Please rate all 6 parameters before submitting",
          "कृपया सबमिट करने से पहले सभी 6 मानदंडों को रेट करें",
        ),
      });
      return;
    }
    if (!feedback.trim()) {
      getErrorToast({
        message: t(
          "Please provide your comments / suggestions",
          "कृपया अपनी टिप्पणियाँ / सुझाव दर्ज करें",
        ),
      });
      return;
    }
    if (!reason.trim()) {
      getErrorToast({
        message:
          statusAction === "RESOLVED"
            ? t(
                "Please enter remarks/reason for resolution",
                "कृपया समाधान के लिए टिप्पणी/कारण दर्ज करें",
              )
            : t(
                "Please enter a reason for reopening",
                "कृपया पुनः खोलने का कारण दर्ज करें",
              ),
      });
      return;
    }
    mutation.mutate();
  };

  useEffect(() => {
    setRatings(getInitialRatings(existingRating));
    if (feedback !== existingFeedback) {
      setFeedback(existingFeedback || "");
    }
  }, [existingRating, existingFeedback]);

  if (isAlreadySubmitted) {
    return (
      <div className="mt-6 p-4 bg-emerald-50/50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>{t("Feedback Submitted", "प्रतिक्रिया सबमिट की गई")}</span>
        </div>
        <div className="space-y-2 text-sm text-emerald-950 dark:text-emerald-100">
          {detailedRating ||
          (typeof existingRating === "object" && existingRating !== null) ? (
            <div className="space-y-2">
              {FEEDBACK_METRICS.map((m, idx) => (
                <div
                  key={m.key}
                  className="flex items-center justify-between gap-2 flex-wrap"
                >
                  <span className="font-medium text-emerald-800 dark:text-emerald-300">
                    {idx + 1}. {t(m.en, m.hi)}
                  </span>
                  <Rating
                    rating={
                      (detailedRating || existingRating)?.[m.key] || 0
                    }
                    editable={false}
                    showValue={true}
                    ratingLabels={ratingLabels}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-medium text-emerald-800 dark:text-emerald-300">
                {t("Rating", "रेटिंग")}:
              </span>
              <Rating
                rating={typeof existingRating === "number" ? existingRating : 0}
                editable={false}
                showValue={true}
                ratingLabels={ratingLabels}
              />
            </div>
          )}
          {existingFeedback && (
            <div>
              <span className="font-medium text-emerald-800 dark:text-emerald-300">
                {t("Comments", "टिप्पणियाँ")}:
              </span>
              <p className="mt-1 p-3 bg-card rounded-lg border border-emerald-100 dark:border-emerald-900 text-foreground italic">
                "{existingFeedback}"
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 p-4 bg-card border border-border rounded-xl space-y-4">
      <div className="flex items-center gap-2 font-semibold text-foreground">
        <MessageSquare className="w-5 h-5 text-primary" />
        <h3>{t("Rate Resolution Experience", "समाधान अनुभव को रेट करें")}</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-3">
          {FEEDBACK_METRICS.map((metric, idx) => (
            <div key={metric.key} className="space-y-1">
              <Label className="block text-sm font-medium text-muted-foreground">
                {idx + 1}. {t(metric.en, metric.hi)} *
              </Label>
              <Rating
                rating={ratings[metric.key]}
                editable={true}
                onRatingChange={(val) =>
                  setRatings((prev) => ({ ...prev, [metric.key]: val }))
                }
                showValue={true}
                ratingLabels={ratingLabels}
              />
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="feedback-textarea"
            className="text-sm font-medium text-muted-foreground"
          >
            {t("Your Comments / Suggestions *", "आपकी टिप्पणियाँ / सुझाव *")}
          </Label>
          <Textarea
            id="feedback-textarea"
            placeholder={t(
              "Share your thoughts on the resolution or officer's conduct...",
              "समाधान या अधिकारी के आचरण पर अपने विचार साझा करें...",
            )}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            required
            rows={3}
            className="resize-none mt-2"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-muted-foreground">
            {t(
              "What would you like to do with this complaint? *",
              "आप इस शिकायत के साथ क्या करना चाहते हैं? *",
            )}
          </Label>
          <div className="grid grid-cols-2 gap-3 mt-2">
            <button
              type="button"
              onClick={() => setStatusAction("RESOLVED")}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                statusAction === "RESOLVED"
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm ring-2 ring-emerald-600/30"
                  : "bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-100/60 dark:hover:bg-emerald-950/60"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t("Resolved", "समाधान")}</span>
            </button>

            {isWithin7Days && (
              <button
                type="button"
                onClick={() => setStatusAction("REOPEN")}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  statusAction === "REOPEN"
                    ? "bg-amber-500 text-white border-amber-500 shadow-sm ring-2 ring-amber-500/30"
                    : "bg-amber-50/60 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-100/60 dark:hover:bg-amber-950/60"
                }`}
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>{t("Reopen", "पुनः खोलें")}</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="feedback-reason"
            className="text-sm font-medium text-muted-foreground "
          >
            {statusAction === "RESOLVED"
              ? t("Reason / Resolution Remarks *", "समाधान टिप्पणी / कारण *")
              : t("Reason for Reopening *", "पुनः खोलने का कारण *")}
          </Label>
          <Textarea
            id="feedback-reason"
            placeholder={
              statusAction === "RESOLVED"
                ? t(
                    "e.g. Issue has been fixed, thank you...",
                    "उदा. समस्या का समाधान हो गया है, धन्यवाद...",
                  )
                : t(
                    "e.g. Work is incomplete / not resolved correctly...",
                    "उदा. कार्य अपूर्ण है / सही ढंग से हल नहीं हुआ...",
                  )
            }
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            rows={2}
            className="resize-none mt-2"
          />
        </div>

        <Button
          type="submit"
          disabled={
            !allRated ||
            !feedback.trim() ||
            !reason.trim() ||
            mutation.isPending
          }
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {mutation.isPending ? (
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {t("Submit Feedback", "प्रतिक्रिया सबमिट करें")}
        </Button>
      </form>
    </div>
  );
};

export default ComplaintFeedback;
