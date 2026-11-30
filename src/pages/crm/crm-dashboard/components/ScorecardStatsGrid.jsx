import React from "react";
import {
  Clock,
  CheckCircle2,
  Star,
  Ticket,
  PhoneMissed,
  PhoneOff,
  PhoneIncoming,
  PhoneForwarded,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import { Skeleton } from "@/components/ui/skeleton";

function formatTrendLabel(trendData, previousLabel) {
  if (!trendData?.trend || trendData.trendValue === null) {
    return undefined;
  }
  const sign = trendData.trend === "up" ? "+" : "-";
  return previousLabel
    ? `${sign}${trendData.trendValue}% (vs ${previousLabel})`
    : `${sign}${trendData.trendValue}%`;
}

export default function ScorecardStatsGrid({ sc, isLoading = false, t }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 9 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-lg xs:rounded-xl border border-border bg-card p-2.5 xs:p-3 sm:p-4 md:p-5 flex flex-col items-center justify-between gap-2"
          >
            <Skeleton className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg" />
            <Skeleton className="h-7 w-16 rounded-md" />
            <Skeleton className="h-4 w-24 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <StatCard
        icon={PhoneIncoming}
        label={t("Received Calls", "प्राप्त कॉल")}
        value={sc.received}
        color="blue"
        trend={sc.receivedTrend?.trend}
        trendValue={formatTrendLabel(sc.receivedTrend, sc.previousLabel)}
      />
      <StatCard
        icon={CheckCircle2}
        label={t("Answered", "उत्तरित")}
        value={sc.answered}
        color="green"
        trend={sc.answeredTrend?.trend}
        trendValue={formatTrendLabel(sc.answeredTrend, sc.previousLabel)}
      />
      <StatCard
        icon={PhoneMissed}
        label={t("Missed", "मिस्ड कॉल")}
        value={sc.missed}
        color="red"
      />
      <StatCard
        icon={PhoneOff}
        label={t("Rejected", "अस्वीकृत")}
        value={sc.rejected}
        color="red"
      />
      <StatCard
        icon={PhoneOff}
        label={t("Dropped Calls", "ड्रॉप की गई कॉल")}
        value={sc.dropped}
        color="red"
      />
      <StatCard
        icon={PhoneForwarded}
        label={t("Transferred Calls", "स्थानांतरित कॉल")}
        value={sc.transferred}
        color="purple"
      />
      <StatCard
        icon={Ticket}
        label={t("Complaint Raised", "शिकायत दर्ज की गई")}
        value={sc.ticketsRaised}
        color="purple"
        trend={sc.ticketsTrend?.trend}
        trendValue={formatTrendLabel(sc.ticketsTrend, sc.previousLabel)}
      />
      <StatCard
        icon={Clock}
        label={t("Avg Talk Time", "औसत बात करने का समय")}
        value={sc.avgTalk}
        color="amber"
      />
      <StatCard
        icon={Star}
        label={t("CSAT", "नागरिक संतुष्टि दर")}
        value={`${sc.csat}/5`}
        color="green"
        sublabel={`SLA: ${sc.sla}%`}
      />
    </div>
  );
}
