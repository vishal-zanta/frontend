import React from "react";
import { Phone, PhoneMissed, Hourglass, AlertTriangle, CheckCircle } from "lucide-react";
import StatCard from "@/components/StatCard";
import { useLanguage } from "@/context/LanguageContext";

export default function InboundCallMetrics() {
  const { t } = useLanguage();
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
        <div className="w-1.5 h-4 bg-primary rounded-full" />
        {t("In-Bound Call Metrics", "इन-बाउंड कॉल मेट्रिक्स")}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard
          icon={Phone}
          label={t("Total Calls", "कुल कॉल")}
          value="8,444"
          color="sky"
        />
        <StatCard
          icon={PhoneMissed}
          label={t("Missed Calls", "मिस्ड कॉल")}
          value="1"
          color="green"
        />
        <StatCard
          icon={Hourglass}
          label={t("In Queue", "कतार में")}
          value="0"
          color="amber"
        />
        <StatCard
          icon={AlertTriangle}
          label={t("Abandoned", "परित्यक्त")}
          value="0"
          color="red"
        />
        <StatCard
          icon={CheckCircle}
          label={t(
            "Avg Successful Calls Per Agent",
            "प्रति एजेंट औसत सफल कॉल",
          )}
          value="62.81"
          color="blue"
          sublabel={t("Data for: 07 Jul 2026", "डेटा दिनांक: 07 जुलाई 2026")}
        />
      </div>
    </div>
  );
}
