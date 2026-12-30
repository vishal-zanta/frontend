import React, { useEffect, useState } from "react";
import { MessageSquare, Send, CheckCircle2, Star } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getErrorToast, getSuccessToast } from "@/utils/helpers";
import { postComplaintFeedback } from "@/api/complaint.api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { QUERY_KEYS } from "@/utils/constants";

const RATING_LABELS = {
  1: ["Poor", "खराब"],
  2: ["Fair", "औसत"],
  3: ["Good", "अच्छा"],
  4: ["Very Good", "बहुत अच्छा"],
  5: ["Excellent", "उत्कृष्ट"],
};

function StarRating({ rating, onRatingChange, editable = true, t }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (editable ? hovered || rating : rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!editable}
            onClick={() => editable && onRatingChange?.(star)}
            onMouseEnter={() => editable && setHovered(star)}
            onMouseLeave={() => editable && setHovered(0)}
            className={`transition-all duration-150 ${editable ? "cursor-pointer hover:scale-110" : "cursor-default"}`}
          >
            <Star
              className={`w-7 h-7 transition-colors ${
                filled
                  ? "fill-amber-400 text-amber-400"
                  : "fill-muted text-muted-foreground/30"
              }`}
            />
          </button>
        );
      })}
      {(hovered || rating) > 0 && (
        <span className="ml-2 text-sm font-semibold text-amber-600">
          {t && RATING_LABELS[hovered || rating]
            ? t(RATING_LABELS[hovered || rating][0], RATING_LABELS[hovered || rating][1])
            : RATING_LABELS[hovered || rating]?.[0] || ""}
        </span>
      )}
    </div>
  );
}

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

export default function OfficerComplaintFeedback({
  complaintId,
  existingRating,
  detailedRating,
  existingFeedback,
  t,
  disabled = false,
}) {
  const qc = useQueryClient();
  const [ratings, setRatings] = useState(() =>
    getInitialRatings(existingRating),
  );
  const [feedback, setFeedback] = useState(existingFeedback || "");

  const isAlreadySubmitted =
    (typeof existingRating === "number" && existingRating > 0) ||
    (typeof existingRating === "object" &&
      existingRating !== null &&
      Object.values(existingRating).some((v) => typeof v === "number" && v > 0)) ||
    (typeof detailedRating === "object" &&
      detailedRating !== null &&
      FEEDBACK_METRICS.some((m) => (detailedRating[m.key] || 0) > 0));

  const allRated = FEEDBACK_METRICS.every((m) => ratings[m.key] > 0);

  const mutation = useMutation({
    mutationFn: () =>
      postComplaintFeedback({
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
      }),
    onSuccess: () => {
      getSuccessToast(
        t("Feedback submitted successfully", "प्रतिक्रिया सफलतापूर्वक सबमिट की गई"),
      );
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.COMPLAINTS_OFFICER] });
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.COMPLAINTS_ALL] });
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.COMPLAINT_DETAIL] });

    },
    onError: (err) => {
      getErrorToast(err);
    },
  });
  useEffect(() => {
    setRatings(getInitialRatings(existingRating));
    if (feedback !== existingFeedback) {
      setFeedback(existingFeedback || "");
    }
  }, [existingRating, existingFeedback]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) return;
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
        message: t("Feedback text is required", "प्रतिक्रिया टेक्स्ट आवश्यक है"),
      });
      return;
    }
    mutation.mutate();
  };

  if (isAlreadySubmitted) {
    return (
      <div className="border-t border-border pt-4 mt-2">
        <div className="text-[10px] lg:text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">
          {t("Citizen Feedback", "नागरिक प्रतिक्रिया")}
        </div>
        <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{t("Feedback Submitted", "प्रतिक्रिया सबमिट की गई")}</span>
          </div>
          {detailedRating || (typeof existingRating === "object" && existingRating !== null) ? (
            <div className="space-y-2">
              {FEEDBACK_METRICS.map((m, idx) => (
                <div key={m.key} className="space-y-0.5">
                  <span className="text-xs font-medium text-muted-foreground block">
                    {idx + 1}. {t(m.en, m.hi)}
                  </span>
                  <StarRating
                    rating={(detailedRating || existingRating)?.[m.key] || 0}
                    editable={false}
                    t={t}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-medium text-muted-foreground">
                {t("Rating:", "रेटिंग:")}
              </span>
              <StarRating rating={existingRating} editable={false} t={t} />
            </div>
          )}
          {existingFeedback && (
            <p className="text-xs text-muted-foreground bg-card rounded-lg border border-emerald-100 dark:border-emerald-900 px-3 py-2 italic">
              "{existingFeedback}"
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="border-t border-border pt-4 mt-2">
      <div className="text-[10px] lg:text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">
        {t("Citizen Feedback", "नागरिक प्रतिक्रिया")}
      </div>
      <div className="p-3 bg-card border border-border rounded-xl space-y-3">
        <div className="flex items-center gap-2 font-semibold text-foreground text-sm">
          <MessageSquare className="w-4 h-4 text-primary shrink-0" />
          <span>{t("Rate Resolution Experience", "समाधान अनुभव को रेट करें")}</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-2.5">
            {FEEDBACK_METRICS.map((metric, idx) => (
              <div key={metric.key} className="space-y-1">
                <Label className="block text-xs font-medium text-muted-foreground">
                  {idx + 1}. {t(metric.en, metric.hi)} *
                </Label>
                <StarRating
                  rating={ratings[metric.key]}
                  onRatingChange={(val) =>
                    setRatings((prev) => ({ ...prev, [metric.key]: val }))
                  }
                  editable={!disabled}
                  t={t}
                />
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="officer-feedback-textarea"
              className="text-xs font-medium text-muted-foreground"
            >
              {t("Comments / Suggestions *", "टिप्पणियाँ / सुझाव *")}
            </Label>
            <Textarea
              id="officer-feedback-textarea"
              placeholder={t(
                "Share thoughts on the resolution...",
                "समाधान पर अपने विचार साझा करें...",
              )}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={3}
              disabled={disabled}
              className="resize-none text-sm disabled:opacity-75 disabled:cursor-not-allowed"
            />
          </div>

          <Button
            type="submit"
            size="sm"
            disabled={disabled || !allRated || !feedback.trim() || mutation.isPending}
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer disabled:cursor-not-allowed"
          >
            {mutation.isPending ? (
              <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-primary-foreground border-t-transparent" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            {t("Submit Feedback", "प्रतिक्रिया सबमिट करें")}
          </Button>
        </form>
      </div>
    </div>
  );
}
