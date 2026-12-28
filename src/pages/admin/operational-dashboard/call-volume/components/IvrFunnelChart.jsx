import React from "react";
import { ChartCard } from "@/components/ChartCard";
import { PieChartCard } from "@/components/Charts";
import { useLanguage } from "@/context/LanguageContext";

export default function IvrFunnelChart({ data }) {
  const { t } = useLanguage();

  const hindiMapping = {
    "Total Calls": "कुल कॉल",
    "Answered Calls": "उत्तरित कॉल",
    "Transfer Calls": "स्थानांतरित कॉल",
    "Drop Calls": "ड्रॉप कॉल",
  };
  return (
    <ChartCard
      title={t("IVR Completion vs Drop-off", "आईवीआर समाप्ति बनाम ड्रॉप-ऑफ")}
      subtitle={t("IVR funnel analysis", "आईवीआर फनल विश्लेषण")}
    >
      <PieChartCard
        data={(Array.isArray(data) ? data : []).map((v) => ({
          ...v,
          name: t(v.name, hindiMapping[v.name] || v.name),
        }))}
      />
    </ChartCard>
  );
}
