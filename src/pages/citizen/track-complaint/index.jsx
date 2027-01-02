import React, { useState, useMemo } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PortalLayout from "@/components/PortalLayout";
import CenterLayout from "@/components/CenterLayout";
import { useLanguage } from "@/context/LanguageContext";
import LoaderErrWrapper from "@/components/LoaderErrWrapper";
import { useQuery } from "@tanstack/react-query";

import ComplaintDetailsView from "./components/ComplaintDetailsView";
import SearchComplaint from "./components/SearchComplaint";
import PreviousComplaintsTable from "./components/PreviousComplaintsTable";
import Filter from "@/components/Filter";
import {
  useGetComplaints,
  useGetComplaintById,
  useGetDepartments,
} from "@/hooks/useGetQuery";
import { getCitizenExternalComplaintsById } from "@/api/externalDept.api";
import {
  departmentsList as externalDepartmentsList,
  getExternalDepartment,
  isExternalDepartment,
} from "@/utils/departments";
import { STATUS_ACTIONS } from "@/utils/constants";
import Pagination from "@/components/Pagination";
import usePagination from "@/hooks/usePagination";

export default function TrackComplaint({ role = "citizen" }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const complaintId = searchParams.get("complaint") || searchParams.get("id");
  const grievanceTypeParam = searchParams.get("grievanceType");
  const departmentCodeParam = searchParams.get("departmentCode");
  const { page, limit, ...pageProps } = usePagination();
  const [searchId, setSearchId] = useState("");
  const [filters, setFilters] = useState({
    status: searchParams.get("status") ?? "",
  });
  const [sortBy, setSortBy] = useState();
  const [sortOrder, setSortOrder] = useState();

  const statusFilter = filters.status;
  const departmentFilter = filters.department;

  const isDeptExternal = Boolean(
    departmentFilter && isExternalDepartment(departmentFilter),
  );

  const isExternal =
    grievanceTypeParam === "EXTERNAL" ||
    Boolean(departmentCodeParam && isExternalDepartment(departmentCodeParam));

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
        isMultiple: true,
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

  const {
    data: listData,
    isLoading: isListLoading,
    error: listError,
  } = useGetComplaints(
    [page, limit, searchId, statusFilter, departmentFilter, sortBy, sortOrder],
    {
      page,
      limit,
      search: searchId || undefined,
      status: statusFilter || undefined,
      department:
        !isDeptExternal && departmentFilter ? departmentFilter : undefined,
      departmentCode:
        isDeptExternal && departmentFilter ? departmentFilter : undefined,
      sortBy: sortBy || undefined,
      sortOrder: sortOrder || undefined,
    },
    !complaintId,
  );
  const compl = listData?.data?.data?.docs || [];
  const totalPages = listData?.data?.data?.pagination?.totalPages || 1;

  const {
    data: detailData,
    isLoading: isInternalLoading,
    error: internalError,
  } = useGetComplaintById(
    [complaintId],
    { _id: complaintId },
    Boolean(complaintId && !isExternal),
  );

  const {
    data: externalDetailData,
    isLoading: isExternalLoading,
    error: externalError,
  } = useQuery({
    queryKey: ["external-complaint", complaintId],
    queryFn: () => getCitizenExternalComplaintsById(complaintId || ""),
    enabled: Boolean(complaintId && isExternal),
  });

  const isDetailLoading = isExternal ? isExternalLoading : isInternalLoading;
  const detailError = isExternal ? externalError : internalError;
  const complaint = isExternal
    ? externalDetailData?.data?.data
    : detailData?.data?.data;

  const filteredComplaints = compl;

  const handlePrint = () => {
    window.print();
  };

  const showDetails = !!complaintId;
  const showNotFound = showDetails && !isDetailLoading && !complaint;

  const handleBack = () => {
    setSearchId("");
    setSearchParams({}, { replace: true });
    navigate(-1);
  };

  const deptCode = complaint?.departmentCode || departmentCodeParam;
  const externalDept = deptCode ? getExternalDepartment(deptCode) : null;
  const ExternalViewComponent =
    externalDept?.citizenViewComponent || externalDept?.viewComponent;

  return (
    <PortalLayout role={role}>
      <CenterLayout className="p-4 sm:p-6">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="p-2 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title={t("Back", "पीछे जाएं")}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                {statusFilter?.toUpperCase() === "RESOLVED"
                  ? t("Resolved Complaints", "समाधान की गई शिकायतें")
                  : statusFilter?.toUpperCase() === "IN_PROGRESS"
                    ? t("In-Progress Complaints", "प्रगति पर शिकायतें")
                    : statusFilter?.toUpperCase() === "CLOSED"
                      ? t("Closed Complaints", "बंद शिकायतें")
                      : statusFilter?.toUpperCase() === "REOPENED"
                        ? t("Reopened Complaints", "पुनः खोली गई शिकायतें")
                        : statusFilter?.toUpperCase() === "OPEN"
                          ? t("Open Complaints", "लंबित शिकायतें")
                          : statusFilter?.toUpperCase() === "ESCALATED"
                            ? t("Escalated Complaints", "हस्तांतरित शिकायतें")
                            : t(
                                "Check Complaint Status",
                                "शिकायत की स्थिति देखें",
                              )}
              </h1>
            </div>
          </div>
        </div>

        {showDetails ? (
          <div className="space-y-4">
            <LoaderErrWrapper isLoading={isDetailLoading} error={detailError}>
              {complaint ? (
                isExternal && ExternalViewComponent ? (
                  <ExternalViewComponent
                    data={complaint}
                    onPrint={handlePrint}
                  />
                ) : (
                  <ComplaintDetailsView
                    complaint={complaint}
                    t={t}
                    onPrint={handlePrint}
                  />
                )
              ) : (
                showNotFound && (
                  <div className="bg-card rounded-xl border border-border p-12 text-center no-print mb-6">
                    <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      {t(
                        "No complaint found with number",
                        "इस संख्या के साथ कोई शिकायत नहीं मिली",
                      )}{" "}
                      "{complaintId}".
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {t(
                        "Try check your previous complaints table or check the complaint number again.",
                        "अपनी पिछली शिकायतों की तालिका देखें या संख्या दोबारा देखें।",
                      )}
                    </p>
                  </div>
                )
              )}
            </LoaderErrWrapper>
          </div>
        ) : (
          <>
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
              isLoading={isListLoading}
              error={listError}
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
          </>
        )}
      </CenterLayout>
    </PortalLayout>
  );
}
