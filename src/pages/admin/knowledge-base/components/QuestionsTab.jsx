import React, { useMemo } from "react";
import { HelpCircle, Sparkles } from "lucide-react";
import MyTable from "@/components/MyTable";
import { Badge } from "@/components/ui/badge";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import useIsMobile from "@/hooks/useIsMobile";
import { useLanguage } from "@/context/LanguageContext";

export default function QuestionsTab({ questionsData, isLoading, error }) {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const payload = questionsData?.data?.data || {};
  const questions = Array.isArray(payload.questions) ? payload.questions : [];
  const popularSet = useMemo(
    () => new Set(Array.isArray(payload.popular) ? payload.popular : []),
    [payload.popular],
  );

  const tableHeaders = [
    { id: "index", label: "#", className: "w-12 text-center" },
    { id: "question", label: t("Question", "प्रश्न") },
    {
      id: "popularity",
      label: t("Status", "स्थिति"),
      className: "w-32 text-right",
    },
  ];

  const tableBody = questions.map((item, idx) => {
    const isPopular = popularSet.has(item.question);
    return {
      index: {
        value: idx + 1,
        className: "text-center text-xs text-muted-foreground font-mono",
      },
      question: {
        render: () => (
          <div className="max-w-3xl truncate" title={item.question}>
            <span className="text-sm font-medium text-foreground">
              {item.question}
            </span>
          </div>
        ),
      },
      popularity: {
        className: "text-right",
        render: () =>
          isPopular ? (
            <Badge
              variant="outline"
              className="text-[10px] inline-flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
            >
              <Sparkles className="w-3 h-3" />
              {t("Popular", "लोकप्रिय")}
            </Badge>
          ) : (
            <span className="text-xs text-muted-foreground">-</span>
          ),
      },
    };
  });

  return (
    <LoaderErrWrapper
      isLoading={isLoading}
      error={error?.response?.data?.message || error?.message}
    >
      {questions.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-sm text-muted-foreground">
          {t("No questions found.", "कोई प्रश्न नहीं मिला।")}
        </div>
      ) : isMobile ? (
        <div className="grid grid-cols-1 gap-3">
          {questions.map((item) => {
            const isPopular = popularSet.has(item.question);
            return (
              <div
                key={item.id || item.question}
                title={item.question}
                className="bg-card rounded-xl border border-border p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-medium text-foreground leading-snug">
                    {item.question}
                  </p>
                </div>
                {isPopular && (
                  <Badge
                    variant="outline"
                    className="text-[10px] shrink-0 bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    {t("Popular", "लोकप्रिय")}
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <MyTable tableHeaders={tableHeaders} tableBody={tableBody} />
        </div>
      )}
    </LoaderErrWrapper>
  );
}
