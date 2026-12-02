import React, { useMemo } from "react";
import { Users, Activity, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { getTrendProps } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import ChannelSatisfactionChart from "./components/ChannelSatisfactionChart";
import TopIssuesChart from "./components/TopIssuesChart";

export default function CitizenInteractionTab({
  citizenInteractionData,
  isLoading,
  error,
  period = "monthly",
}) {
  const { t } = useLanguage();

  const apiData = citizenInteractionData?.data?.data || {};
  const current = apiData.metrics?.currentPeriod || {};
  const previous = apiData.metrics?.previousPeriod || {};

  const totalInteractions = current.totalInteractions ?? 0;
  const uniqueCitizens = current.uniqueCitizens ?? 0;
  const repeatRate = current.repeat ?? 0;
  const satisfaction = current.satisfaction ?? 0;

  const interactionsTrend = getTrendProps(
    totalInteractions,
    previous.totalInteractions,
    false,
    t,
    period,
  );
  const uniqueCitizensTrend = getTrendProps(
    uniqueCitizens,
    previous.uniqueCitizens,
    false,
    t,
    period,
  );

  const radarData = useMemo(
    () =>
      (apiData.charts?.bySource || []).map((item) => ({
        subject: item.name || "-",
        A: item.satisfaction ?? 0,
        B: item.volume ?? 0,
      })),
    [apiData.charts?.bySource],
  );

  const topIssuesData = useMemo(
    () =>
      (apiData.charts?.byService || []).map((item) => ({
        issue: t(item.name || "-", item.titleHindi || item.name || "-"),
        count: item.count ?? 0,
      })),
    [apiData.charts?.byService, t],
  );

  return (
    <LoaderErrWrapper isLoading={isLoading} error={error}>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={Users}
            label={t("Total Interactions", "कुल सहभागिता")}
            value={totalInteractions.toLocaleString("en-IN")}
            color="blue"
            {...interactionsTrend}
          />
          <StatCard
            icon={Users}
            label={t("Unique Citizens", "विशिष्ट नागरिक")}
            value={uniqueCitizens.toLocaleString("en-IN")}
            color="green"
            {...uniqueCitizensTrend}
          />
          <StatCard
            icon={Activity}
            label={t("Repeat Rate", "पुनरावृत्ति दर")}
            value={`${repeatRate}%`}
            color="amber"
          />
          <StatCard
            icon={TrendingUp}
            label={t("Satisfaction", "संतुष्टि")}
            value={`${satisfaction}/5`}
            color="purple"
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChannelSatisfactionChart data={radarData} xKey="subject" />
          <TopIssuesChart data={topIssuesData} xKey="issue" />
        </div>
      </div>
    </LoaderErrWrapper>
  );
}
