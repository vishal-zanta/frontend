import React, { useMemo } from "react";
import { PhoneCall, PhoneMissed, Clock, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { getTrendProps } from "@/utils/helpers";
import { useLanguage } from "@/context/LanguageContext";
import CallTrafficChart from "./components/CallTrafficChart";
import IvrFunnelChart from "./components/IvrFunnelChart";
import PeakHourChart from "./components/PeakHourChart";
import moment from "moment";

const PIE_COLORS = {
  totalCalls: "#3b82f6",
  answeredCalls: "#22c55e",
  transferredCalls: "#f59e0b",
  droppedCalls: "#ef4444",
};

export default function CallVolumeTab({
  callVolumeData,
  isLoading,
  error,
  period = "weekly",
}) {
  const { t } = useLanguage();

  const apiData = callVolumeData?.data?.data || {};
  const current = apiData.metrics?.currentPeriod || {};
  const previous = apiData.metrics?.previousPeriod || {};
  const charts = apiData.charts || {};

  const totalCalls = current.totalCalls ?? 0;
  const missedCalls = current.missedCalls ?? 0;
  const avgDuration = `${current.avgCallDurationSeconds ?? 0}s`;
  const answerRate = current.answerRate ?? 0;

  const totalCallsTrend = getTrendProps(
    totalCalls,
    previous.totalCalls,
    false,
    t,
    period,
  );
  const missedCallsTrend = getTrendProps(
    missedCalls,
    previous.missedCalls,
    true,
    t,
    period,
  );
  const answerRateTrend = getTrendProps(
    answerRate,
    previous.answerRate,
    false,
    t,
    period,
  );

  const trafficData = useMemo(
    () =>
      (charts.trafficBarGraph || []).map((item) => ({
        label: item.label || item.date || "-",
        calls: item.receivedCalls ?? item.totalCalls ?? 0,
        answered: item.answeredCalls ?? 0,
      })),
    [charts.trafficBarGraph],
  );

  const funnelData = useMemo(
    () =>
      (charts.pieChart || []).map((item) => ({
        name: item.name,
        value: item.count ?? 0,
        color: PIE_COLORS[item.key] || "#64748b",
      })),
    [charts.pieChart],
  );

  const { peakTimeline, peakHour } = useMemo(() => {
    const timeline = charts.peakHoursLineGraph?.timeline || [];
    let maxCalls = -1;
    let peakTime = "-";
    const mapped = timeline.map((item) => {
      const incoming = item.incomingCalls ?? 0;
      if (incoming > maxCalls && incoming > 0) {
        maxCalls = incoming;
        peakTime = item.time || item.label || "-";
      }
      return {
        time: item.time || item.label || "-",
        calls: incoming,
        answered: item.answeredCalls ?? 0,
      };
    });
    return { peakTimeline: mapped, peakHour: peakTime };
  }, [charts.peakHoursLineGraph]);

  return (
    <LoaderErrWrapper isLoading={isLoading} error={error}>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={PhoneCall}
            label={t("Total Calls", "कुल कॉल")}
            value={totalCalls.toLocaleString("en-IN")}
            color="blue"
            {...totalCallsTrend}
          />
          <StatCard
            icon={PhoneMissed}
            label={t("Missed Calls", "मिस कॉल")}
            value={missedCalls.toLocaleString("en-IN")}
            color="red"
            {...missedCallsTrend}
          />
          <StatCard
            icon={Clock}
            label={t("Avg Call Duration", "औसत कॉल अवधि")}
            value={avgDuration}
            color="amber"
          />
          <StatCard
            icon={TrendingUp}
            label={t("Answer Rate", "उत्तर दर")}
            value={`${answerRate}%`}
            color="green"
            sublabel={t("Target: 95%", "लक्ष्य: 95%")}
            {...answerRateTrend}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CallTrafficChart data={trafficData} xKey="label" />
          <IvrFunnelChart data={funnelData} />
        </div>
        <PeakHourChart data={peakTimeline} xKey="time" peakHour={moment(charts?.peakHoursLineGraph?.date).format("DD-MM-YYYY")} />
      </div>
    </LoaderErrWrapper>
  );
}
