import React, { useState, useMemo } from "react";
import PortalLayout from "@/components/PortalLayout";
import { useLanguage } from "@/context/LanguageContext";
import { useQuery } from "@tanstack/react-query";
import { getDashboardAnalytics } from "./api";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";

import QuickActions from "./components/QuickActions";
import StatsGrid from "./components/StatsGrid";
import SearchComplaint from "../track-complaint/components/SearchComplaint";
import Filter from "@/components/Filter";
import PreviousComplaintsTable from "../track-complaint/components/PreviousComplaintsTable";
import { useGetComplaints, useGetDepartments } from "@/hooks/useGetQuery";
import { departmentsList as externalDepartmentsList } from "@/utils/departments";
import { STATUS_ACTIONS } from "@/utils/constants";
import Pagination from "@/components/Pagination";
import usePagination from "@/hooks/usePagination";

export default function CitizenDashboard() {
  const { t } = useLanguage();
  const [searchId, setSearchId] = useState("");
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState();
  const [sortOrder, setSortOrder] = useState();

  const statusFilter = filters.status;
  const departmentFilter = filters.department;

  const {
    data: res,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["citizen-dashboard-analytics"],
    queryFn: getDashboardAnalytics,
  });

  const { data: deptRes } = useGetDepartments();
  const apiDepartmentsList =
    deptRes?.data?.data?.docs || deptRes?.data?.data || [];

  const filterOptions = useMemo(() => {
    const internalOptions = (
      Array.isArray(apiDepartmentsList) ? apiDepartmentsList : []
    ).map((d) => ({
      label: t(
        d.title || d.name_en || d.name || "",
        d.titleHindi || d.name_local || d.title || d.name || "",
      ),
      value: d._id || d.id,
    }));

    const externalOptions = externalDepartmentsList
      .filter((dept) => !dept.isHide)
      .map((dept) => ({
        label: t(dept.name, dept.nameHindi || dept.name),
        value: dept.key,
      }));

    return [
      {
        filterKey: "department",
        label: "Department",
        labelHindi: "विभाग",
        isMultiple: false,
        options: [...internalOptions, ...externalOptions],
      },
      {
        filterKey: "status",
        label: "Status",
        labelHindi: "स्थिति",
        isMultiple: true,
        options: STATUS_ACTIONS.map((action) => ({
          label: t(
            action.badgeLabel || action.label,
            action.badgeLabelHindi ||
              action.labelHindi ||
              action.badgeLabel ||
              action.label,
          ),
          value: action.value,
        })),
      },
    ];
  }, [apiDepartmentsList, t]);

  const { page, limit, ...pageProps } = usePagination();
  const {
    data: listData,
    isLoading: isComplaintsLoading,
    error: complaintsError,
  } = useGetComplaints(
    [page, limit, searchId, statusFilter, departmentFilter, sortBy, sortOrder],
    {
      page,
      limit,
      search: searchId || undefined,
      status: statusFilter || undefined,
      department: departmentFilter || undefined,
      sortBy: sortBy || undefined,
      sortOrder: sortOrder || undefined,
    },
  );

  const analytics = res?.data?.data;
  const filteredComplaints = listData?.data?.data?.docs || [];
  const totalPages = listData?.data?.data?.pagination?.totalPages || 1;

  const externalStatusCount = useMemo(() => {
    if (!analytics || typeof analytics !== "object") return 0;
    const presentKeys = new Set([
      "totalcomplaints",
      "total",
      "open",
      "pending",
      "inprogress",
      "in_progress",
      "resolved",
      "closed",
      "reopened",
      "escalated",
      "rejected",
      "internalagg",
      "externalagg",
      "internalstatus",
    ]);

    return Object.entries(analytics).reduce((sum, [key, val]) => {
      const normalizedKey = key.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (
        !presentKeys.has(normalizedKey) &&
        !presentKeys.has(key.toLowerCase())
      ) {
        const count = typeof val === "number" ? val : Number(val);
        if (!isNaN(count)) {
          return sum + count;
        }
      }
      return sum;
    }, 0);
  }, [analytics]);

  const externalAggTotal = useMemo(() => {
    if (Array.isArray(analytics?.externalAgg)) {
      return analytics.externalAgg.reduce(
        (sum, item) => sum + (Number(item?.count) || 0),
        0,
      );
    }
    return externalStatusCount;
  }, [analytics?.externalAgg, externalStatusCount]);

  const internalAggTotal = useMemo(() => {
    if (Array.isArray(analytics?.internalAgg)) {
      return analytics.internalAgg.reduce(
        (sum, item) => sum + (Number(item?.count) || 0),
        0,
      );
    }
    if (Array.isArray(analytics?.internalStatus)) {
      return analytics.internalStatus.reduce(
        (sum, item) => sum + (Number(item?.count) || 0),
        0,
      );
    }
    return 0;
  }, [analytics?.internalAgg, analytics?.internalStatus]);

  const getInternalCount = (status) => {
    if (Array.isArray(analytics?.internalAgg)) {
      const item = analytics.internalAgg.find(
        (entry) =>
          entry?._id?.toUpperCase() === status.toUpperCase() ||
          entry?.status?.toUpperCase() === status.toUpperCase() ||
          entry?.internalStatus?.toUpperCase() === status.toUpperCase(),
      );
      if (item !== undefined) return Number(item.count) || 0;
    }
    if (Array.isArray(analytics?.internalStatus)) {
      const item = analytics.internalStatus.find(
        (entry) =>
          entry?._id?.toUpperCase() === status.toUpperCase() ||
          entry?.status?.toUpperCase() === status.toUpperCase(),
      );
      if (item !== undefined) return Number(item.count) || 0;
    }
    if (
      analytics?.internalStatus &&
      typeof analytics.internalStatus === "object"
    ) {
      const val =
        analytics.internalStatus[status] ??
        analytics.internalStatus[status.toLowerCase()];
      if (val !== undefined) return Number(val) || 0;
    }
    return undefined;
  };

  const getExternalCount = (status) => {
    if (Array.isArray(analytics?.externalAgg)) {
      return analytics.externalAgg.reduce((sum, entry) => {
        const entryStatus = (entry?._id || entry?.status || "").toUpperCase();
        if (entryStatus === status.toUpperCase()) {
          return sum + (Number(entry?.count) || 0);
        }
        return sum;
      }, 0);
    }
    return 0;
  };

  const totalCount =
    Array.isArray(analytics?.externalAgg) || Array.isArray(analytics?.internalAgg)
      ? externalAggTotal + internalAggTotal
      : (analytics?.totalComplaints ?? analytics?.total ?? 0);

  const externalPendingCount = getExternalCount("PENDING");
  const externalResolvedCount = getExternalCount("RESOLVED");
  const openCount =
    getInternalCount("OPEN") ?? analytics?.OPEN ?? analytics?.open ?? 0;
  const pendingCount =
    (getInternalCount("PENDING") ??
      analytics?.PENDING ??
      analytics?.pending ??
      0) + externalPendingCount;
  const inProgressInternalCount =
    getInternalCount("IN_PROGRESS") ??
    analytics?.IN_PROGRESS ??
    analytics?.inProgress ??
    0;
  const inProgressCount =
    inProgressInternalCount +
    Math.max(
      0,
      externalAggTotal - externalPendingCount - externalResolvedCount,
    );
  const resolvedCount =
    (getInternalCount("RESOLVED") ??
      analytics?.RESOLVED ??
      analytics?.resolved ??
      0) + externalResolvedCount;
  const closedCount =
    getInternalCount("CLOSED") ?? analytics?.CLOSED ?? analytics?.closed ?? 0;
  const reopenedCount =
    getInternalCount("REOPENED") ??
    analytics?.REOPENED ??
    analytics?.reopened ??
    0;
  const escalatedCount =
    getInternalCount("ESCALATED") ??
    analytics?.ESCALATED ??
    analytics?.escalated ??
    0;

  const stats = [
    {
      label: t("Total Raised", "कुल दर्ज शिकायतें"),
      value: totalCount,
      filter: "all",
    },
    {
      label: t("Pending", "लंबित"),
      value: openCount + pendingCount,
      filter: "OPEN",
      navigateTo: `/citizen/track?filter.status=OPEN,PENDING`,
    },
    {
      label: t("In Progress", "प्रगति में"),
      value: inProgressCount,
      filter: "IN_PROGRESS",
      navigateTo: `/citizen/track?filter.status=IN_PROGRESS&filter.department=${externalDepartmentsList
        .filter((dept) => !dept.isHide)
        .map((dept) => dept.key)
        .join(",")}`,
    },
    {
      label: t("Resolved", "समाधान किया गया"),
      value: resolvedCount,
      filter: "RESOLVED",
    },
    {
      label: t("Closed", "निष्पादित"),
      value: closedCount,
      filter: "CLOSED",
    },
    {
      label: t("Reopened", "पुनः खोली गई शिकायतें"),
      value: reopenedCount,
      filter: "REOPENED",
    },
    {
      label: t("Escalated", "उच्च स्तर पर भेजी गई"),
      value: escalatedCount,
      filter: "ESCALATED",
    },
  ];

  return (
    <PortalLayout role="citizen">
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
        <QuickActions t={t} />

        <div className="space-y-2.5">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">
            {t("My Complaint Status", "मेरी शिकायत की स्थिति")}
          </h2>
          <LoaderErrWrapper isLoading={isLoading} error={error}>
            <StatsGrid stats={stats} />
          </LoaderErrWrapper>
        </div>

        <SearchComplaint
          searchId={searchId}
          setSearchId={setSearchId}
          t={t}
          filterNode={
            <Filter
              filters={filters}
              setFilters={setFilters}
              filterOptions={filterOptions}
            />
          }
        />

        <PreviousComplaintsTable
          filteredComplaints={filteredComplaints}
          t={t}
          isLoading={isComplaintsLoading}
          error={complaintsError}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={(newSortBy, newSortOrder) => {
            setSortBy(newSortBy);
            setSortOrder(newSortOrder);
          }}
          activePage={page}
          activeLimit={limit}
          Pagination={
            <Pagination
              page={page}
              limit={limit}
              {...pageProps}
              totalPage={totalPages}
            />
          }
        />
      </div>
    </PortalLayout>
  );
}
