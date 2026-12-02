import React, { useMemo } from "react";
import { Activity, Clock, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { getTrendProps } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import GrievanceFlowChart from "./components/GrievanceFlowChart";

export default function GrievanceTab({
  grievanceData,
  isLoading,
  error,
  period = "today",
}) {
  const { t } = useLanguage();

  const apiData = grievanceData?.data?.data || {};
  const current = apiData.metrics?.currentPeriod || {};
  const previous = apiData.metrics?.previousPeriod || {};

  const totalTickets = current.totalTickets ?? 0;
  const pending = current.pending ?? 0;
  const resolved = current.resolved ?? 0;
  const escalated = current.escalated ?? 0;

  const totalTrend = getTrendProps(
    totalTickets,
    previous.totalTickets,
    false,
    t,
    period,
  );
  const pendingTrend = getTrendProps(
    pending,
    previous.pending,
    true,
    t,
    period,
  );
  const resolvedTrend = getTrendProps(
    resolved,
    previous.resolved,
    false,
    t,
    period,
  );
  const escalatedTrend = getTrendProps(
    escalated,
    previous.escalated,
    true,
    t,
    period,
  );

  const trendData = useMemo(
    () =>
      (apiData.charts?.trend || []).map((item) => ({
        label: item.label || item.date || "-",
        raised: item.raised ?? 0,
        resolved: item.resolved ?? 0,
        pending: item.pending ?? 0,
      })),
    [apiData.charts?.trend],
  );

  return (
    <LoaderErrWrapper isLoading={isLoading} error={error}>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={Activity}
            label={t("Total Tickets", "कुल टिकट")}
            value={totalTickets.toLocaleString("en-IN")}
            color="blue"
            {...totalTrend}
          />
          <StatCard
            icon={Clock}
            label={t("Pending", "लंबित")}
            value={pending.toLocaleString("en-IN")}
            color="amber"
            {...pendingTrend}
          />
          <StatCard
            icon={TrendingUp}
            label={t("Resolved", "निराकृत")}
            value={resolved.toLocaleString("en-IN")}
            color="green"
            {...resolvedTrend}
          />
          <StatCard
            icon={Activity}
            label={t("Escalated", "उच्चाधिकारित")}
            value={escalated.toLocaleString("en-IN")}
            color="red"
            {...escalatedTrend}
          />
        </div>
        <GrievanceFlowChart data={trendData} xKey="label" />
      </div>
    </LoaderErrWrapper>
  );
}
