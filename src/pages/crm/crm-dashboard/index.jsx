import React, { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import ModeWiseComplaintsChart from "../../admin/dashboard/components/charts/ModeWiseComplaintsChart";
import { useGetCallsScorecard } from "../query";
import { SCORECARD_PERIODS } from "./constants";
import { formatAvgTalkTime, getTrendData } from "./utils";
import DashboardHeader from "./components/DashboardHeader";
import ScorecardPeriodSelector from "./components/ScorecardPeriodSelector";
import ScorecardStatsGrid from "./components/ScorecardStatsGrid";
import RecentCallsList from "./components/RecentCallsList";
import ReadOnlyNotice from "./components/ReadOnlyNotice";

export default function CRMDashboard() {
  const { t } = useLanguage();
  const { profile, profiledata } = useAuth();
  const isSupervisor = profiledata?.isCCS || !profiledata?.isCCE;
  const [scorecardPeriod, setScorecardPeriod] = useState("monthly");

  const {
    data: scorecardApiData,
    isLoading,
    isFetching,
  } = useGetCallsScorecard({
    period: scorecardPeriod,
  });

  const isScorecardLoading = isLoading || isFetching;
  const apiData = scorecardApiData?.data?.data;

  const sc = useMemo(() => {
    const current = apiData?.current || {};
    const previous = apiData?.previous || {};
    const received = current.received ?? 0;
    const answered = current.answered ?? 0;
    const ticketsRaised = current.complaintRaised ?? 0;
    const csat =
      current.ratingCount > 0
        ? (current.ratingSum / current.ratingCount).toFixed(1)
        : "0.0";
    const sla =
      current.totalSlaCalls > 0
        ? ((current.slaCompliantCount / current.totalSlaCalls) * 100).toFixed(1)
        : "0.0";

    return {
      received,
      answered,
      missed: current.missed ?? 0,
      rejected: current.rejected ?? 0,
      dropped: current.dropped ?? 0,
      transferred: current.transferred ?? 0,
      ticketsRaised,
      avgTalk: formatAvgTalkTime(
        current.totalTalkTimeSeconds,
        current.talkTimeCount,
      ),
      csat,
      sla,
      previousLabel: apiData?.labels?.previous || "",
      receivedTrend: getTrendData(previous.received, received),
      answeredTrend: getTrendData(previous.answered, answered),
      ticketsTrend: getTrendData(previous.complaintRaised, ticketsRaised),
    };
  }, [apiData]);

  const modeData =
    apiData?.sourceWiseComplaints || apiData?.current?.complaintsBySource || [];
  const recentCalls = apiData?.recentCalls || [];

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <DashboardHeader
        isSupervisor={isSupervisor}
        profile={profile}
        profiledata={profiledata}
        t={t}
      />

      <ScorecardPeriodSelector
        periods={SCORECARD_PERIODS}
        scorecardPeriod={scorecardPeriod}
        onPeriodChange={setScorecardPeriod}
        t={t}
      />

      <ScorecardStatsGrid sc={sc} isLoading={isScorecardLoading} t={t} />

      {isScorecardLoading ? (
        <div className="bg-card rounded-xl border border-border p-5 space-y-4">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-64 w-full rounded-lg" />
        </div>
      ) : (
        <ModeWiseComplaintsChart mainData={modeData} />
      )}

      <RecentCallsList
        calls={recentCalls}
        isLoading={isScorecardLoading}
        t={t}
      />

      <ReadOnlyNotice t={t} />
    </div>
  );
}
