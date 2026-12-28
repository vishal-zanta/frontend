import React, { useState } from "react";
import moment from "moment";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { getTrendProps, getEntityLabel } from "@/utils/helpers";
import {
  useGetPerformanceDashboard,
  useGetPerformanceDashboardServices,
} from "./operational-dashboard/hooks";
import { useGetDistricts } from "./master-data/hooks";
import {
  PERFORMANCE_DATA,
  ULB_INTELLIGENCE,
  ESCALATION_DATA,
  ESCALATION_BY_CATEGORY,
  AGING_ANALYSIS,
  OFFICER_RANKING,
} from "@/lib/biharData";
import PortalLayout from "@/components/PortalLayout";
import StatCard from "@/components/StatCard";
import { ChartCard, SectionTitle } from "@/components/ChartCard";
import { BarChartCard, PieChartCard } from "@/components/Charts";
import { Award, TrendingUp, AlertTriangle, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import TimeRangeFilter from "@/components/TimeRangeFilter";
import { MAX_LIMIT } from "@/utils/constants";
import useGetRoles from "@/hooks/query/useGetRoles";
import { useGetUsers } from "@/pages/admin/user-management/hooks";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

export default function PerformanceDashboard() {
  const { t } = useLanguage();
  const { profiledata } = useAuth();
  const [period, setPeriod] = useState("today");
  const [dateRange, setDateRange] = useState({});
  const [filters, setFilters] = useState({});
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const { data: districtsRes } = useGetDistricts();
  const districtsList = Array.isArray(districtsRes?.data?.data)
    ? districtsRes.data.data
    : Array.isArray(districtsRes?.data)
      ? districtsRes.data
      : [];

  const { data: rolesApiData } = useGetRoles(
    [],
    { page: 1, limit: MAX_LIMIT },
    profiledata?.isAdmin,
  );
  // const rolesList = ;
  const roleOptions = (rolesApiData?.data?.docs || [])
    .filter(
      (r) =>
        r.designationEnglish.startsWith("L1") ||
        r.designationEnglish.startsWith("L2"),
    )
    .map((r) => ({
      label: r.designationEnglish,
      value: r._id,
    }));
  const roleIds = roleOptions.map((r) => r.value).join(",");
  const { data: usersApiData } = useGetUsers(
    ["all-users-performance", roleIds],
    {
      page: 1,
      limit: MAX_LIMIT,
      role: roleIds,
    },
    !!roleIds && profiledata?.isAdmin,
  );

  const usersList =
    usersApiData?.data?.data?.docs ||
    usersApiData?.data?.docs ||
    usersApiData?.docs ||
    [];

  const filterOptions = [
    {
      filterKey: "role",
      label: t("By Designation", "पदनाम के अनुसार"),
      options: roleOptions,
    },
    {
      filterKey: "user",
      label: t("By User", "उपयोगकर्ता के अनुसार"),
      options: usersList.map((u) => ({
        label: u.name,
        value: u._id,
      })),
    },
  ];
  const sub =
    period === "today"
      ? t("vs yesterday", "बनाम कल")
      : period === "weekly"
        ? t("vs last week", "बनाम पिछला सप्ताह")
        : t("vs last month", "बनाम पिछला महीना");

  const {
    data: performanceData,
    isLoading: performanceLoading,
    error: performanceError,
  } = useGetPerformanceDashboard({
    filter: period !== "custom" ? period : undefined,
    ...(dateRange?.from && {
      fromDate: moment(dateRange.from).format("YYYY-MM-DD"),
    }),
    ...(dateRange?.to && {
      toDate: moment(dateRange.to).format("YYYY-MM-DD"),
    }),
    ...(filters?.role && { role: filters.role }),
    ...(filters?.user && { user: filters.user }),
    // ...(selectedDistrict && { district: selectedDistrict }),
  });

  const { data: performanceServicesData } = useGetPerformanceDashboardServices({
    filter: period !== "custom" ? period : undefined,
    ...(dateRange?.from && {
      fromDate: moment(dateRange.from).format("YYYY-MM-DD"),
    }),
    ...(dateRange?.to && {
      toDate: moment(dateRange.to).format("YYYY-MM-DD"),
    }),
    ...(filters?.role && { role: filters.role }),
    ...(filters?.user && { user: filters.user }),
    ...(selectedDistrict && { district: selectedDistrict }),
  });

  const apiData = performanceData?.data?.data || {};
  const current = apiData.metrics?.currentPeriod || {};
  const previous = apiData.metrics?.previousPeriod || {};
  const charts = apiData.charts || {};

  const slaTrend = getTrendProps(
    current.avgSlaCompliance,
    previous.avgSlaCompliance,
    false,
    t,
    period,
  );
  const breachTrend = getTrendProps(
    current.avgBreachRate,
    previous.avgBreachRate,
    true,
    t,
    period,
  );

  const serviceWiseData = (
    performanceServicesData?.data?.data?.services || []
  ).map((item) => ({
    service: t(item.name || "-", item.titleHindi || item.name || "-"),
    count: item.count ?? 0,
  }));

  const districtWiseData = (charts.districtWisePerformance || []).map(
    (item) => ({
      division: t(
        item.name || "-",
        item.nameHindi || item.name_local || item.name || "-",
      ),
      complaints: item.total ?? 0,
      resolved: item.resolved ?? 0,
      pending: item.pending ?? 0,
      rejected: item.rejected ?? 0,
    }),
  );

  const timeDelayedData = (charts.timeDelayedServices || []).map((item) => ({
    service: t(
      item.serviceName || item.name || "-",
      item.nameHindi || item.titleHindi || item.serviceName || item.name || "-",
    ),
    breachRate: item.breachRate ?? 0,
  }));

  const rankings = apiData?.officerRankingReport?.rankings || [];
  const topOfficer = rankings[0] || null;

  const escalationColors = [
    "#1d4ed8",
    "#f59e0b",
    "#ef4444",
    "#a855f7",
    "#22c55e",
    "#0ea5e9",
  ];
  const escalationLevelsData = (charts.escalationLevels || []).map(
    (item, idx) => ({
      name: item.label || `${item.fromLevel || ""} → ${item.toLevel || ""}`,
      value: item.count ?? 0,
      color: escalationColors[idx % escalationColors.length],
    }),
  );

  const escalationByCategoryData = (
    charts.escalationByServiceCategory || []
  ).map((item) => ({
    category: t(
      item.serviceName || item.name || "-",
      item.nameHindi || item.titleHindi || item.serviceName || item.name || "-",
    ),
    escalations: item.escalatedCount ?? item.count ?? 0,
  }));

  const agingAnalysisData = (charts.agingAnalysis || []).map((item) => ({
    range: item.label || item.key || "-",
    count: item.count ?? 0,
  }));

  return (
    // <PortalLayout role="superadmin">
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <SectionTitle
          title={t("Performance Dashboard", "प्रदर्शन डैशबोर्ड")}
          subtitle={""}
        >
          <TimeRangeFilter
            period={period}
            setPeriod={setPeriod}
            dateRange={dateRange}
            setDateRange={setDateRange}
            filters={filters}
            setFilters={setFilters}
            filterOptions={profiledata?.isAdmin ? filterOptions : null}
            boxClassName={"flex-wrap sm:flex-nowrap"}
          />
        </SectionTitle>
      </div>

      {/* Stats ON TOP */}
      <LoaderErrWrapper isLoading={performanceLoading} error={performanceError}>
      <div
        className={`grid grid-cols-2 ${topOfficer ? "md:grid-cols-4" : "md:grid-cols-3"} gap-4`}
      >
        <StatCard
          icon={TrendingUp}
          label={t("Avg SLA Compliance", "औसत एसएलए अनुपालन")}
          value={`${current.avgSlaCompliance ?? 0}%`}
          color="green"
          sublabel={t("Target: 95%", "लक्ष्य: 95%")}
          {...slaTrend}
        />
        <StatCard
          icon={AlertTriangle}
          label={t("Avg Breach Rate", "औसत उल्लंघन दर")}
          value={`${current.avgBreachRate ?? 0}%`}
          color="red"
          sublabel={t("Target: <5%", "लक्ष्य: <5%")}
          {...breachTrend}
        />
        <StatCard
          icon={Clock}
          label={t("Avg Resolution Time", "औसत समाधान")}
          value={current.avgResolutionTime || "0h"}
          color="blue"
          sublabel={t("Target: <2 days", "लक्ष्य: <2 दिन")}
        />
        {topOfficer && (
          <StatCard
            icon={Award}
            label={t("Top Officer", "शीर्ष अधिकारी")}
            value={topOfficer.name || topOfficer.officer || "-"}
            sublabel={`${topOfficer.slaCompliancePercentage ?? 0}% ${t("SLA", "एसएलए")}`}
            color="purple"
          />
        )}
      </div>

      {/* Service & District performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t("Service-wise Performance", "सेवा-वार प्रदर्शन")}
          subtitle={t(
            "SLA compliance by service category",
            "सेवा श्रेणी द्वारा एसएलए अनुपालन",
          )}
          actions={
            <div className="flex flex-col  gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {t("District", "जिला")}:
              </span>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label={t("Select District", "जिला चुनें")}
                className="h-8 px-2.5 text-xs rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="">{t("All", "सभी")}</option>
                {districtsList.map((d) => (
                  <option key={d._id} value={d._id}>
                    {getEntityLabel(d, t)}
                  </option>
                ))}
              </select>
            </div>
          }
        >
          <BarChartCard
            data={serviceWiseData}
            xKey="service"
            bars={[
              {
                key: "count",
                label: t("Complaints", "शिकायतें"),
                color: "#3b82f6",
              },
            ]}
            legend={false}
          />
        </ChartCard>
        <ChartCard
          title={t("District-wise Performance", "जिला-वार प्रदर्शन")}
          subtitle={t(
            "Complaints resolved vs total by District",
            "जिला द्वारा निराकृत बनाम कुल शिकायतें",
          )}
        >
          <BarChartCard
            data={districtWiseData}
            xKey="division"
            bars={[
              {
                key: "complaints",
                label: t("Total", "कुल"),
                color: "#1d4ed8",
              },
              {
                key: "resolved",
                label: t("Resolved", "निराकृत"),
                color: "#22c55e",
              },
              {
                key: "pending",
                label: t("Pending", "लंबित"),
                color: "#f59e0b",
              },
              {
                key: "rejected",
                label: t("Rejected", "अस्वीकृत"),
                color: "#ef4444",
              },
            ]}
          />
        </ChartCard>
      </div>

      {/* Time Delayed */}
      <ChartCard
        title={t("Time-Delayed Services", "समय-विलंबित सेवाएं")}
        subtitle={t(
          "Average delay & breach rate by service",
          "सेवा द्वारा औसत विलंब और उल्लंघन दर",
        )}
      >
        <BarChartCard
          data={timeDelayedData}
          xKey="service"
          bars={[
            {
              key: "breachRate",
              label: t("Breach Rate %", "उल्लंघन दर %"),
              color: "#ef4444",
            },
          ]}
          legend={false}
        />
      </ChartCard>

      {/* Escalation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={t("Escalation Levels", "वृद्धि के स्तर")}
          subtitle={t(
            "Distribution by escalation level",
            "वृद्धि स्तर द्वारा विवरण",
          )}
        >
          <PieChartCard data={escalationLevelsData} />
        </ChartCard>
        <ChartCard
          title={t(
            "Escalation by Service Category",
            "सेवा श्रेणी द्वारा वृद्धि",
          )}
          subtitle={t("Escalation rate per service", "प्रति सेवा वृद्धि दर")}
        >
          <BarChartCard
            data={escalationByCategoryData}
            xKey="category"
            bars={[
              {
                key: "escalations",
                label: t("Escalations", "वृद्धियां"),
                color: "#ef4444",
              },
            ]}
            legend={false}
          />
        </ChartCard>
      </div>

      {/* Aging Analysis */}
      <ChartCard
        title={t("Aging Analysis", "आयु विश्लेषण")}
        subtitle={t(
          "How many complaints resolved in how many days",
          "कितने दिनों में कितनी शिकायतें निराकृत हुईं",
        )}
      >
        <BarChartCard
          data={agingAnalysisData}
          xKey="range"
          bars={[
            {
              key: "count",
              label: t("Complaints", "शिकायतें"),
              color: "#0ea5e9",
            },
          ]}
          legend={false}
        />
      </ChartCard>

      {/* Officer Ranking */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h3 className="font-bold text-foreground flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />{" "}
            {t("Officer Ranking Report", "अधिकारी रैंकिंग रिपोर्ट")}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">{t("Rank", "रैंक")}</th>
                <th className="px-4 py-2 font-medium">
                  {t("Officer", "अधिकारी")}
                </th>
                <th className="px-4 py-2 font-medium">
                  {t("Designation", "पदनाम")}
                </th>
                <th className="px-4 py-2 font-medium">
                  {t("District", "जिला")}
                </th>
                <th className="px-4 py-2 font-medium text-right">
                  {t("Resolved", "निराकृत")}
                </th>
                <th className="px-4 py-2 font-medium text-right">
                  {t("SLA %", "एसएलए %")}
                </th>
                <th className="px-4 py-2 font-medium">
                  {t("Avg Resolution Time", "औसत निस्तारण")}
                </th>
                <th className="px-4 py-2 font-medium">
                  {t("Rating", "रेटिंग")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rankings.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-6 text-center text-muted-foreground"
                  >
                    {t("No ranking data available.", "कोई रैंकिंग डेटा उपलब्ध नहीं है।")}
                  </td>
                </tr>
              ) : (
                rankings.map((o, i) => (
                  <tr key={o.officerId || i} className="hover:bg-muted/30">
                    <td className="px-4 py-2.5">
                      <span
                        className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs font-bold ${o.rank <= 3 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-muted text-muted-foreground"}`}
                      >
                        #{o.rank}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-medium">
                      {o.name || o.officer || "-"}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {t(
                        o.designation || "-",
                        o.designationHindi || o.designation || "-",
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {t(
                        o.district || "N/A",
                        o.districtHindi || o.district || "N/A",
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold text-emerald-600">
                      {o.resolved ?? o.totalResolved ?? 0}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      {o.slaCompliancePercentage ?? 0}%
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {o.avgResolutionTime || "-"}
                    </td>
                    <td className="px-4 py-2.5 text-amber-600 font-medium">
                      {o.ratingDisplay ||
                        (o.rating != null ? `★ ${o.rating}/5` : "-")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ULB Intelligence */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h3 className="font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-500" />{" "}
            {t("ULB Intelligence Report", "ULB बुद्धिमत्ता रिपोर्ट")}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">{t("ULB", "ULB")}</th>
                <th className="px-4 py-2 font-medium text-right">
                  {t("Population", "जनसंख्या")}
                </th>
                <th className="px-4 py-2 font-medium text-center">
                  {t("Rank", "रैंक")}
                </th>
                <th className="px-4 py-2 font-medium text-right">
                  {t("Complaints", "शिकायतें")}
                </th>
                <th className="px-4 py-2 font-medium text-right">
                  {t("Per Capita", "प्रति व्यक्ति")}
                </th>
                <th className="px-4 py-2 font-medium text-right">
                  {t("SLA %", "एसएलए %")}
                </th>
                <th className="px-4 py-2 font-medium">
                  {t("Rating", "रेटिंग")}
                </th>
                <th className="px-4 py-2 font-medium">{t("Trend", "रुझान")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ULB_INTELLIGENCE.map((u, i) => (
                <tr key={i} className="hover:bg-muted/30">
                  <td className="px-4 py-2.5 font-medium">{u.ulb}</td>
                  <td className="px-4 py-2.5 text-right">
                    {u.population.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <Badge variant="outline" className="text-xs">
                      #{u.rank}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {u.complaints.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-2.5 text-right">{u.perCapita}</td>
                  <td className="px-4 py-2.5 text-right font-semibold">
                    {u.slaCompliance}%
                  </td>
                  <td className="px-4 py-2.5 text-amber-600 font-medium">
                    ★ {u.rating}/5
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`text-xs font-medium ${u.trend === "up" ? "text-emerald-600" : u.trend === "down" ? "text-red-600" : "text-muted-foreground"}`}
                    >
                      {u.trend === "up" ? "↑" : u.trend === "down" ? "↓" : "→"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </LoaderErrWrapper>
    </div>
  );
}
