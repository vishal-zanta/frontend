import React from "react";
import { HelpCircle, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import StatCard from "@/components/StatCard";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { useLanguage } from "@/context/LanguageContext";

export default function KnowledgeStatsCards({ statusData, isLoading, error }) {
  const { t } = useLanguage();
  const status = statusData?.data?.data || {};
  const docs = status.documents || {};

  return (
    <LoaderErrWrapper
      isLoading={isLoading}
      error={error?.response?.data?.message || error?.message}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={HelpCircle}
          label={t("Total Questions", "कुल प्रश्न")}
          value={status.questions ?? 0}
          color="blue"
        />
        <StatCard
          icon={CheckCircle2}
          label={t("Ready Documents", "तैयार दस्तावेज़")}
          value={docs.ready ?? 0}
          color="green"
        />
        <StatCard
          icon={AlertTriangle}
          label={t("Flagged Documents", "फ़्लैग किए गए दस्तावेज़")}
          value={docs.flagged ?? 0}
          color="amber"
        />
        <StatCard
          icon={XCircle}
          label={t("Failed Documents", "विफल दस्तावेज़")}
          value={docs.failed ?? 0}
          color="red"
        />
      </div>
    </LoaderErrWrapper>
  );
}
