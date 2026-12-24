import React, { useState } from "react";
import { ChartCard } from "@/components/ChartCard";
import ComplaintMap, { ComplaintByPlaceDialog } from "@/components/ComplaintMap";
import ExportButton from "@/components/ExportButton";
import { useLanguage } from "@/context/LanguageContext";
import { getEntityLabel } from "@/utils/helpers";

const districtExportColumns = [
  { key: "_id", label: "District" },
  { key: "total", label: "Total" },
  { key: "resolved", label: "Resolved" },
  { key: "pending", label: "Pending" },
  { key: "inProgress", label: "In Progress" },
  { key: "escalated", label: "Escalated" },
];

export default function MapAndDistrictSection({ districtData }) {
  const { t } = useLanguage();
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  let dataList = (districtData || []).map((v) => ({
    ...v,
    districtId: v._id,
    _id: getEntityLabel(v, t),
  }));

  return (
    <div className="space-y-6">
      <ChartCard
        title={t("Complaint Hotspot Map", "शिकायत हॉटस्पॉट मानचित्र")}
        subtitle={t("District-wise complaint density across Bihar", "बिहार भर में जिला-वार शिकायत घनत्व")}
        className=""
      >
        <ComplaintMap
          height={340}
          districtData={districtData}
          showHotspots={false}
          center={[25.61, 85.13]}
          zoom={7}
        />
      </ChartCard>
      <ChartCard
        title={t("District-wise Complaints", "जिला-वार शिकायतें")}
        subtitle={t("Status breakdown by district", "जिले के अनुसार स्थिति विवरण")}
        className="lg:col-span-2"
        actions={
          <ExportButton
            data={dataList}
            columns={districtExportColumns}
            filename="district_wise_complaints"
          />
        }
      >
        <div className="overflow-x-auto max-h-[320px] overflow-y-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 sticky top-0">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-3 py-2 font-medium">{t("District", "जिला")}</th>
                <th className="px-3 py-2 font-medium text-right">{t("Total", "कुल")}</th>
                <th className="px-3 py-2 font-medium text-right">{t("Resolved", "निराकृत")}</th>
                <th className="px-3 py-2 font-medium text-right">{t("Pending", "लंबित")}</th>
                <th className="px-3 py-2 font-medium text-right">{t("In Progress", "प्रगति पर")}</th>
                <th className="px-3 py-2 font-medium text-right">{t("Escalated", "हस्तांतरित किया गया")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {dataList.map((d, i) => (
                <tr
                  key={i}
                  onClick={() =>
                    setSelectedDistrict({
                      districtId: d.districtId,
                      place: getEntityLabel(d) || "-",
                    })
                  }
                  className="hover:bg-muted/30 cursor-pointer"
                >
                  <td className="px-3 py-2 font-medium">{getEntityLabel(d) || "-"}</td>
                  <td className="px-3 py-2 text-right font-semibold">
                    {(d.total || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="px-3 py-2 text-right text-emerald-600">
                    {(d.resolved || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="px-3 py-2 text-right text-amber-600">
                    {(d.pending || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="px-3 py-2 text-right text-blue-600">
                    {(d.inProgress || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="px-3 py-2 text-right text-red-600">
                    {(d.escalated || 0).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <ComplaintByPlaceDialog
        open={Boolean(selectedDistrict)}
        setOpen={(open) => {
          if (!open) setSelectedDistrict(null);
        }}
        place={selectedDistrict?.place}
        districtId={selectedDistrict?.districtId}
      />
    </div>
  );
}
