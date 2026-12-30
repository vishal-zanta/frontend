import React, { useState } from "react";
import moment from "moment";
import { Link } from "react-router-dom";
import { Navigation, FileSpreadsheet } from "lucide-react";
import PortalLayout from "@/components/PortalLayout";
import { OfficerId } from "@/components/ComplaintDetailDialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AssignedComplaintsTable from "./components/AssignedComplaintsTable";
import { useGetFieldVisits } from "@/hooks/query/useGetFieldVisits";
import FieldVisitTable from "../field-visits/components/FieldVisitTable";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import usePagination from "@/hooks/usePagination";
import Pagination from "@/components/Pagination";
import WelcomeComponent from "./components/WelcomeComponent";
import StatsCards from "./components/StatsCards";
import { useGetDashboardData } from "./query";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { getEntityLabel } from "@/utils/helpers";
import { downloadFieldVisitsExcel } from "./helpers";
import TimeRangeFilter from "@/components/TimeRangeFilter";

export default function OfficerDashboard() {
  const { t } = useLanguage();
  const { profile } = useAuth();
  const [period, setPeriod] = useState("weekly");
  const [dateRange, setDateRange] = useState({});

  const assignedServices =
    profile?.officerTagging?.services || profile?.services || [];

  const {
    data: analyticsData,
    isLoading: statsLoading,
    error: statsError,
  } = useGetDashboardData({
    filter: period !== "custom" ? period : undefined,
    ...(dateRange?.from && {
      fromDate: moment(dateRange.from).format("YYYY-MM-DD"),
    }),
    ...(dateRange?.to && {
      toDate: moment(dateRange.to).format("YYYY-MM-DD"),
    }),
  });

  const {
    page: visitPage,
    limit: visitLimit,
    ...visitPageProps
  } = usePagination(1);

  const {
    data: visitsApiData,
    isLoading: visitsLoading,
    error: visitsError,
  } = useGetFieldVisits({
    page: visitPage,
    limit: visitLimit,
    filter: period !== "custom" ? period : undefined,
    ...(dateRange?.from && {
      fromDate: moment(dateRange.from).format("YYYY-MM-DD"),
    }),
    ...(dateRange?.to && {
      toDate: moment(dateRange.to).format("YYYY-MM-DD"),
    }),
  });

  const fieldVisits = visitsApiData?.data?.data?.docs || [];
  const totalVisitPages =
    visitsApiData?.data?.data?.pagination?.totalPages ?? 1;


  return (
    // <PortalLayout role="officer">
    <div className="p-3 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex items-center justify-end">
        <TimeRangeFilter
          period={period}
          setPeriod={setPeriod}
          dateRange={dateRange}
          setDateRange={setDateRange}
          optionsView={{
            daily: false,
            monthly: true,
            weekly: true,
            yearly: true,
          }}
        />
      </div>
      <WelcomeComponent analyticsData={analyticsData} />

      <StatsCards
        analyticsData={analyticsData}
        isLoading={statsLoading}
        error={statsError}
        period={period}
      />

      {/* Department / Services */}
      <div className="bg-card rounded-xl border border-border p-3 lg:p-4">
        <div className="flex items-center justify-between mb-2 gap-2">
          <h3 className="font-bold text-foreground text-xs lg:text-sm">
            {t("Department & Services Assigned", "सौंपे गए विभाग और सेवाएं")}
          </h3>
          {/* <span className="text-[10px] lg:text-xs text-muted-foreground shrink-0">
            {t("Officer ID:", "अधिकारी आईडी:")}{" "}
            <OfficerId id={profile?.userCode || "-"} />
          </span> */}
        </div>
        <div className="flex flex-wrap gap-1.5 lg:gap-2">
          {assignedServices.length > 0 ? (
            assignedServices.map((s, idx) => {
              const serviceName =
                getEntityLabel(s, t) ||
                s?.title ||
                s?.name ||
                (typeof s === "string" ? s : "-");
              const deptName =
                getEntityLabel(s?.department, t) ||
                s?.department?.title ||
                s?.department?.name ||
                "";
              return (
                <Badge
                  key={s._id || s.id || idx}
                  variant="outline"
                  className="text-[10px] lg:text-xs bg-primary/10 text-primary"
                >
                  {serviceName}
                  {deptName ? ` - ${deptName}` : ""}
                </Badge>
              );
            })
          ) : (
            <span className="text-xs lg:text-sm text-muted-foreground">
              {t("No services assigned", "कोई सेवा सौंपी नहीं गई")}
            </span>
          )}
        </div>
      </div>

      {/* Assigned Complaints Table */}
      <AssignedComplaintsTable period={period} dateRange={dateRange} />

      {/* Field Visits Table */}
      <div className="bg-card rounded-xl border border-border">
        <div className="px-3 lg:px-5 py-3 lg:py-4 border-b border-border flex items-center justify-between gap-2">
          <h3 className="font-bold text-foreground text-xs lg:text-sm flex items-center gap-1.5 lg:gap-2">
            <Navigation className="w-3.5 h-3.5 lg:w-4 lg:h-4" />{" "}
            {t("Field Visits", "फील्ड विजिट")}
          </h3>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => downloadFieldVisitsExcel(fieldVisits, t)}
              disabled={fieldVisits.length === 0}
              title={t("Download Excel", "एक्सेल डाउनलोड करें")}
              className="hover:bg-emerald-500/10 border-border hover:border-emerald-500/30 hover:text-emerald-600 transition-colors cursor-pointer  h-7 lg:h-9"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            </Button>
            <Link to="/officer/field-visits">
              <Button variant="outline" size="sm" className="text-xs h-7 lg:h-9">
                {t("View All", "सभी देखें")}
              </Button>
            </Link>
          </div>
        </div>
        <LoaderErrWrapper isLoading={visitsLoading} error={visitsError}>
          <FieldVisitTable filtered={fieldVisits} isHideAction={true} />
          <div>
            <Pagination
              page={visitPage}
              limit={visitLimit}
              totalPage={totalVisitPages}
              isLoading={visitsLoading}
              {...visitPageProps}
            />
          </div>
        </LoaderErrWrapper>
      </div>
    </div>
  );
}
