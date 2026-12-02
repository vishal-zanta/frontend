import React from "react";
import { ChartCard } from "@/components/ChartCard";
import { BarChartCard } from "@/components/Charts";
import { useLanguage } from "@/context/LanguageContext";
import { getEntityLabel } from "@/utils/helpers";

export default function GrievanceNatureChart({ data }) {
  const { t } = useLanguage();

  const chartData =
    data && data.length > 0
      ? data.map((d) => ({
          nature: t(d?.name , d?.titleHindi) ,
          complaints: d?.count,
        }))
      : [];

  return (
    <ChartCard
      title={t("Grievance Nature", "शिकायत की प्रकृति")}
      subtitle={t(
        "Complaints distribution by grievance nature",
        "शिकायत की प्रकृति के अनुसार शिकायतों का वितरण",
      )}
    >
      <BarChartCard
        data={chartData}
        xKey="nature"
        bars={[
          {
            key: "complaints",
            label: t("No. of Complaints", "शिकायतों की संख्या"),
            color: "#3b82f6",
          },
        ]}
        height={280}
        legend={false}
      />
    </ChartCard>
  );
}
