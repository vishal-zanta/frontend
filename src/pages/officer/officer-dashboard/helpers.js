import { getEntityLabel } from "@/utils/helpers";

export const formatComplaintLocation = (c, t) => {
  const loc = c.location || c.address || c.citizenInfo?.address || {};
  const isUrban = Boolean(loc.isUrban);
  const districtName = getEntityLabel(loc.district, t);
  const urbanPanchayatName = getEntityLabel(loc.urbanPanchayat, t);
  const wardName = getEntityLabel(loc.ward, t);
  const villageName = getEntityLabel(loc.village, t);
  const panchayatName = getEntityLabel(loc.panchayat, t);
  const blockName = getEntityLabel(loc.block || loc.subdivision, t);
  const villageOrWard = getEntityLabel(loc.villageOrWard, t);
  const pincode = loc.pincode || loc.pinCode;

  const parts = isUrban
    ? [wardName, urbanPanchayatName, districtName, pincode]
    : [
        villageName,
        panchayatName,
        blockName,
        villageOrWard,
        districtName,
        pincode,
      ];

  const filtered = parts.filter(Boolean);
  if (filtered.length > 0) return filtered.join(", ");
  if (loc.addressLine) return loc.addressLine;
  if (c.ward) return c.ward;
  return "N/A";
};

export const formatComplaintSla = (sla) => {
  if (sla === "N/A" || sla === null || sla === undefined || sla === "")
    return "N/A";
  const num = Number(sla);
  if (isNaN(num)) return String(sla);
  if (num > 48) {
    const days = Math.floor(num / 24);
    const hrs = num % 24;
    return hrs > 0 ? `${days}d ${hrs}h` : `${days}d`;
  }
  return `${num}h`;
};

export const downloadAssignedComplaintsExcel = (complaints = [], t) => {
  if (!Array.isArray(complaints) || complaints.length === 0) return;

  const columns = [
    {
      label: t("Complaint ID", "शिकायत आईडी"),
      getValue: (c) => c.grievanceId || c.id || c._id || "N/A",
    },
    {
      label: t("Service", "सेवा"),
      getValue: (c) =>
        getEntityLabel(
          c.classification?.service ||
            c.serviceDetails ||
            c.service ||
            c.classification?.subService?.service ||
            c.serviceName,
          t,
        ) || "N/A",
    },
    {
      label: t("Location", "स्थान"),
      getValue: (c) => formatComplaintLocation(c, t),
    },
    {
      label: t("Priority", "प्राथमिकता"),
      getValue: (c) => c.assignedPriority || c.priority || "NORMAL",
    },
    {
      label: t("SLA", "सेवा-स्तर की निर्धारित समय-सीमा"),
      getValue: (c) =>
        formatComplaintSla(
          c.classification?.service?.sla ??
            c.classification?.subService?.sla ??
            c.slaHours ??
            "N/A",
        ),
    },
    {
      label: t("Status", "स्थिति"),
      getValue: (c) => c.status || "PENDING",
    },
  ];

  const header = columns
    .map((c) => `"${String(c.label).replace(/"/g, '""')}"`)
    .join(",");
  const rows = complaints.map((row) =>
    columns
      .map((c) => `"${String(c.getValue(row) ?? "").replace(/"/g, '""')}"`)
      .join(","),
  );

  const csv = "\uFEFF" + [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Assigned-complaints-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const downloadFieldVisitsExcel = (visits = [], t, isShowAssignedOfficer = false) => {
  if (!Array.isArray(visits) || visits.length === 0) return;

  const columns = [
    {
      label: t("Visit ID", "दौरा आईडी"),
      getValue: (fv) => fv.visitId || fv._id || "N/A",
    },
    {
      label: t("Complaint ID", "शिकायत आईडी"),
      getValue: (fv) => fv.grievance?.grievanceId || fv.grievance?._id || "N/A",
    },
    {
      label: t("Date of Complaint", "शिकायत की तारीख"),
      getValue: (fv) =>
        fv.grievance?.createdAt
          ? new Date(fv.grievance.createdAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "N/A",
    },
    ...(isShowAssignedOfficer
      ? [
          {
            label: t("Assigned Officer", "नियुक्त अधिकारी"),
            getValue: (fv) =>
              fv?.assignedOfficer?.name
                ? `${fv.assignedOfficer.name}${
                    fv.assignedOfficer.userCode
                      ? ` (${fv.assignedOfficer.userCode})`
                      : ""
                  }`
                : "N/A",
          },
        ]
      : []),
    {
      label: t("Scheduled Visit", "निर्धारित दौरे की तारीख"),
      getValue: (fv) =>
        fv.schedule
          ? new Date(fv.schedule).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "N/A",
    },
    {
      label: t("Service", "सेवा"),
      getValue: (fv) =>
        getEntityLabel(
          fv.grievance?.classification?.service || fv.grievance?.service,
          t,
        ) || "N/A",
    },
    {
      label: t("Location", "स्थान"),
      getValue: (fv) => formatComplaintLocation(fv.grievance || {}, t),
    },
    {
      label: t("Priority", "प्राथमिकता"),
      getValue: (fv) =>
        fv.grievance?.assignedPriority || fv.grievance?.priority || "NORMAL",
    },
    {
      label: t("Status", "स्थिति"),
      getValue: (fv) => fv.status || "SCHEDULED",
    },
  ];

  const header = columns
    .map((c) => `"${String(c.label).replace(/"/g, '""')}"`)
    .join(",");
  const rows = visits.map((row) =>
    columns
      .map((c) => `"${String(c.getValue(row) ?? "").replace(/"/g, '""')}"`)
      .join(","),
  );

  const csv = "\uFEFF" + [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Field-visits-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
