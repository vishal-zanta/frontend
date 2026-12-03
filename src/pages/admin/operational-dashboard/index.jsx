import React, { useEffect, useState } from "react";
import moment from "moment";
import { useSearchParams } from "react-router-dom";
import { Phone, Users, Clock, Activity, BarChart3, Server } from "lucide-react";
import {
  IVR_STATS,
  HOURLY_DISPOSITION,
  DAILY_VOLUME,
  WEEKLY_VOLUME,
  MONTHLY_VOLUME,
} from "@/lib/biharData";
import PortalLayout from "@/components/PortalLayout";
import { useAuth } from "@/context/AuthContext";
import { CCE_ROLES, MAX_LIMIT, PERMISSIONS } from "@/utils/constants";

import CallVolumeTab from "./call-volume";
import CcePerformanceTab from "./cce-performance";
import SlaPerformanceTab from "./sla-performance";
import GrievanceTab from "./grievance";
import CitizenInteractionTab from "./citizen-interaction";
import SystemTab from "./system";
import { useLanguage } from "@/context/LanguageContext";
import {
  useGetCallVolumeTraffic,
  useGetGrievanceManagement,
  useGetCitizenInteraction,
  useGetSlaPerformance,
} from "./hooks";
import TimeRangeFilter from "@/components/TimeRangeFilter";

import { SectionTitle } from "@/components/ChartCard";
import { useGetUsers } from "../user-management/hooks";
import { useGetDepartments } from "../master-data/hooks";

const tabs = [
  {
    id: "call-volume",
    labelEn: "Call Volume & Traffic",
    labelHi: "कॉल मात्रा और ट्रैफ़िक",
    icon: Phone,
    permissions: PERMISSIONS.OPERATIONAL_CALL_VOLUME,
  },
  {
    id: "cce-performance",
    labelEn: "CCE Performance",
    labelHi: "ग्राहक सेवा अधिकारी प्रदर्शन",
    icon: Users,
    permissions: PERMISSIONS.OPERATIONAL_CCE_PERFORMANCE,
  },
  {
    id: "sla-performance",
    labelEn: "Service Level Performance",
    labelHi: "सेवा स्तर का प्रदर्शन",
    icon: Clock,
    permissions: PERMISSIONS.OPERATIONAL_SLA_PERFORMANCE,
  },
  {
    id: "grievance",
    labelEn: "Grievance & Ticket Management",
    labelHi: "शिकायत और टिकटिंग प्रबंधन",
    icon: Activity,
    permissions: PERMISSIONS.OPERATIONAL_GRIEVANCE,
  },
  {
    id: "citizen-interaction",
    labelEn: "Citizen Interaction Analytics",
    labelHi: "नागरिक सहभागिता विश्लेषण",
    icon: BarChart3,
    permissions: PERMISSIONS.OPERATIONAL_CITIZEN_INTERACTION,
  },
  {
    id: "system",
    labelEn: "System & Infrastructure",
    labelHi: "सिस्टम और अवसंरचना",
    icon: Server,
    permissions: PERMISSIONS.OPERATIONAL_SYSTEM,
  },
];

export default function OperationalDashboard() {
  const { t } = useLanguage();
  const { hasPermission, rolesMap } = useAuth();
  const [searchParams] = useSearchParams();
  const [period, setPeriod] = useState("today");
  const [dateRange, setDateRange] = useState({});
  const [filters, setFilters] = useState({
    user: "",
    department: "",
  });

  const cceRoleIds = CCE_ROLES.map((r) => rolesMap?.get(r)).filter(Boolean);
  const params = {
    page: 1,
    limit: MAX_LIMIT,
    roles: cceRoleIds.join(","),
  };
  const { data: userDataApi } = useGetUsers(
    [JSON.stringify(params)],
    params,
    cceRoleIds.length > 0,
  );
  const usersData = (userDataApi?.data?.data?.docs || []).map((v) => ({
    label: v.name,
    value: v._id,
  }));

  const { data: departmentApiData } = useGetDepartments([], {
    page: 1,
    limit: MAX_LIMIT,
  });
  const departmentData = (departmentApiData?.data?.data?.docs || []).map(
    (d) => ({
      label: d.title || d.name || "",
      value: d._id,
    }),
  );
  // console.log({usersData})
  const filteredTabs = tabs.filter((t) => hasPermission(t.permissions));

  const tab =
    (filteredTabs.map((t) => t.id).includes(searchParams.get("tab"))
      ? searchParams.get("tab")
      : undefined) ??
    filteredTabs?.[0]?.id ??
    "call-volume";

  const activeTab = filteredTabs.find((t) => t.id === tab);

  const filterParams = {
    filter: period !== "custom" ? period : undefined,
    ...(dateRange?.from && {
      fromDate: moment(dateRange.from).format("YYYY-MM-DD"),
    }),
    ...(dateRange?.to && {
      toDate: moment(dateRange.to).format("YYYY-MM-DD"),
    }),
  };

  const {
    data: callVolumeData,
    isLoading: callVolumeLoading,
    error: callVolumeError,
  } = useGetCallVolumeTraffic(filterParams, { enabled: tab === "call-volume" });

  const {
    data: grievanceData,
    isLoading: grievanceLoading,
    error: grievanceError,
  } = useGetGrievanceManagement(filterParams, { enabled: tab === "grievance" });

  const {
    data: citizenInteractionData,
    isLoading: citizenInteractionLoading,
    error: citizenInteractionError,
  } = useGetCitizenInteraction(filterParams, {
    enabled: tab === "citizen-interaction",
  });

  const {
    data: slaData,
    isLoading: slaLoading,
    error: slaError,
  } = useGetSlaPerformance(
    {
      ...filterParams,
      ...(filters.department && { department: filters.department }),
    },
    {
      enabled: tab === "sla-performance",
    },
  );

  const periodData = {
    daily: {
      label: t("Today", "आज"),
      sub: t("vs yesterday", "बनाम कल"),
      calls: IVR_STATS.totalCallsToday,
      answered: IVR_STATS.callsAnswered,
      missed: IVR_STATS.callsMissed,
      successRate: IVR_STATS.successRate,
      avgWaitTime: IVR_STATS.avgWaitTime,
      peakHour: IVR_STATS.peakHour,
      chartData: HOURLY_DISPOSITION,
      chartXKey: "hour",
      chartXLabel: "Hour",
      totalTickets: 1092,
      activeTickets: 1092,
      pendingAssignment: 412,
      resolvedToday: 143,
      escalated: 537,
      grievanceChart: DAILY_VOLUME,
      grievanceXKey: "label",
    },
    weekly: {
      label: t("This Week", "इस सप्ताह"),
      sub: t("vs last week", "बनाम पिछला सप्ताह"),
      calls: IVR_STATS.totalCallsToday * 7,
      answered: IVR_STATS.callsAnswered * 7,
      missed: IVR_STATS.callsMissed * 7,
      successRate: 94.2,
      avgWaitTime: "42s",
      peakHour: "Mon 10:00–11:00 AM",
      chartData: WEEKLY_VOLUME.map((w) => ({
        hour: w.week,
        calls: w.raised,
        answered: w.resolved,
      })),
      chartXKey: "hour",
      chartXLabel: "Week",
      totalTickets: 2090,
      activeTickets: 2090,
      pendingAssignment: 580,
      resolvedToday: 890,
      escalated: 620,
      grievanceChart: WEEKLY_VOLUME,
      grievanceXKey: "week",
    },
    monthly: {
      label: t("This Month", "इस महीने"),
      sub: t("vs last month", "बनाम पिछला महीना"),
      calls: IVR_STATS.totalCallsToday * 30,
      answered: IVR_STATS.callsAnswered * 30,
      missed: IVR_STATS.callsMissed * 30,
      successRate: 93.8,
      avgWaitTime: "45s",
      peakHour: "Jul 10:00–11:00 AM",
      chartData: MONTHLY_VOLUME.map((m) => ({
        hour: m.month,
        calls: m.raised,
        answered: m.resolved,
      })),
      chartXKey: "hour",
      chartXLabel: "Month",
      totalTickets: 6020,
      activeTickets: 6020,
      pendingAssignment: 1240,
      resolvedToday: 3890,
      escalated: 890,
      grievanceChart: MONTHLY_VOLUME,
      grievanceXKey: "month",
    },
  };
  const pd = periodData[period] || {
    ...periodData.daily,
    label:
      dateRange?.from && dateRange?.to
        ? `${new Date(dateRange.from).toLocaleDateString()} - ${new Date(dateRange.to).toLocaleDateString()}`
        : t("Custom Range", "कस्टम अवधि"),
    sub: t("custom range", "कस्टम अवधि"),
  };

  useEffect(() => {
    setFilters({
      user: "",
      department: "",
    });
  }, [activeTab?.id]);

  return (
    // <PortalLayout role="superadmin">
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <SectionTitle
        title={`${t("Operational Dashboard", "परिचालन डैशबोर्ड")} -
              ${t(activeTab?.labelEn || "", activeTab?.labelHi || "")}`}
        subtitle={""}
      >
        <TimeRangeFilter
          period={period}
          setPeriod={setPeriod}
          dateRange={dateRange}
          setDateRange={setDateRange}
          boxClassName={"flex-wrap sm:flex-nowrap"}
          filterOptions={
            tab === "cce-performance"
              ? [
                  {
                    filterKey: "user",
                    label: t("By Users", "उपयोगकर्ता के अनुसार"),
                    options: usersData,
                  },
                ]
              : tab === "sla-performance"
                ? [
                    {
                      filterKey: "department",
                      label: t("By Department", "विभाग के अनुसार"),
                      options: departmentData,
                    },
                  ]
                : []
          }
          filters={filters}
          setFilters={setFilters}
        />
      </SectionTitle>

      {tab === "call-volume" && (
        <CallVolumeTab
          callVolumeData={callVolumeData}
          isLoading={callVolumeLoading}
          error={callVolumeError}
          period={period}
        />
      )}
      {tab === "cce-performance" && <CcePerformanceTab pd={pd} />}
      {tab === "sla-performance" && (
        <SlaPerformanceTab
          filters={filters}
          pd={pd}
          departmentData={departmentData}
          dateRange={dateRange}
          slaData={slaData}
          isLoading={slaLoading}
          error={slaError}
          period={period}
        />
      )}
      {tab === "grievance" && (
        <GrievanceTab
          grievanceData={grievanceData}
          isLoading={grievanceLoading}
          error={grievanceError}
          period={period}
        />
      )}
      {tab === "citizen-interaction" && (
        <CitizenInteractionTab
          citizenInteractionData={citizenInteractionData}
          isLoading={citizenInteractionLoading}
          error={citizenInteractionError}
          period={period}
        />
      )}
      {tab === "system" && <SystemTab />}
    </div>
  );
}
