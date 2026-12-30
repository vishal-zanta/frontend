import React from "react";
import {
  Inbox,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Percent,
  Timer,
  Star,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { getTrendProps } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import { useNavigate } from "react-router-dom";

export default function StatsCards({
  officer,
  analyticsData,
  isLoading,
  error,
  period = "weekly",
}) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const apiData = analyticsData?.data?.data || {};
  const current = apiData.currentPeriod || {};
  const previous = apiData.previousPeriod || {};

  const total = current.totalAssigned ?? 0;
  const pending = current.pending ?? 0;
  const resolved = current.resolved ?? 0;
  const closed = current.closed ?? 0;
  const slaBreached =
    current.slaBreachNext48Hours ??
    0;

  const slaPercentage =
    current.withinSlaPercentage ?? apiData?.withinSlaPercentage ?? 0;
  const avgResolution =
    current.avgResolutionTime ?? apiData.avgResolution ?? current.avgResolution ?? "0h";
  const rating = current.rating ?? apiData.rating ?? "0";

  const totalTrend = getTrendProps(
    current.totalAssigned,
    previous.totalAssigned,
    false,
    t,
    period,
  );
  const pendingTrend = getTrendProps(
    current.pending,
    previous.pending,
    false,
    t,
    period,
  );
  const resolvedTrend = getTrendProps(
    current.resolved,
    previous.resolved,
    false,
    t,
    period,
  );
  const closedTrend = getTrendProps(
    current.closed,
    previous.closed,
    false,
    t,
    period,
  );
  const previousSlaBreached =
    previous.slaBreachIn48Hours ??
    previous.slaBreachNext48Hrs ??
    previous.slaBreachedIn48Hours ??
    previous.slaBreached ??
    0;
  const slaTrend = getTrendProps(
    slaBreached,
    previousSlaBreached,
    true,
    t,
    period,
  );

  return (
    <LoaderErrWrapper isLoading={isLoading} error={error}>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
        <StatCard
          icon={Inbox}
          label={t("Total Assigned", "कुल आवंटित")}
          value={total}
          color="blue"
          onClick={() => navigate("/officer/complaints")}
          {...totalTrend}
        />
        <StatCard
          icon={Clock}
          label={t("Pending", "लंबित")}
          value={pending}
          color="amber"
          onClick={() =>
            navigate("/officer/complaints?filter.status=IN_PROGRESS,REOPENED")
          }
          {...pendingTrend}
        />
        <StatCard
          icon={CheckCircle2}
          label={t("Resolved", "निस्तारित")}
          value={resolved}
          color="green"
          onClick={() => navigate("/officer/complaints?filter.status=RESOLVED")}
          {...resolvedTrend}
        />
        <StatCard
          icon={CheckCircle2}
          label={t("Closed", "निष्पादित")}
          value={closed}
          color="slate"
          onClick={() => navigate("/officer/complaints?filter.status=CLOSED")}
          {...closedTrend}
        />
        <StatCard
          icon={AlertTriangle}
          label={t(
            "SLA Breach in Next 48 Hrs",
            "अगले 48 घंटों में एसएलए उल्लंघन",
          )}
          value={slaBreached}
          color="red"
          isClicked={Number(slaBreached) > 3}
          {...slaTrend}
        />
        <StatCard
          icon={Percent}
          label={t("Within SLA %", "एस.एल.ए. प्रतिशत (%)")}
          value={slaPercentage+"%"}
          color="emerald"
        />
        <StatCard
          icon={Timer}
          label={t("Avg Resolution Time", "औसत समाधान समय")}
          value={avgResolution}
          color="purple"
        />
        <StatCard
          icon={Star}
          label={t("Rating", "रेटिंग")}
          value={
            <span className="text-amber-500 dark:text-amber-400 flex items-center justify-center gap-1">
              <span>★</span>
              <span>{rating}</span>
            </span>
          }
          color="amber"
        />
      </div>
    </LoaderErrWrapper>
  );
}
