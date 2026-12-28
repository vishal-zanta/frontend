import React from "react";
import {
  Users,
  Activity,
  Lock,
  PhoneCall,
  PhoneOutgoing,
  UserCheck,
  Phone,
  Settings,
  Coffee,
  Clock,
  Hourglass,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import { useLanguage } from "@/context/LanguageContext";

export default function RealTimeStats() {
  const { t } = useLanguage();
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
        <div className="w-1.5 h-4 bg-primary rounded-full" />
        {t(
          "Real-Time Agent & Call Volume Stats",
          "रियल-टाइम एजेंट और कॉल वॉल्यूम आंकड़े",
        )}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-4">
        <StatCard
          icon={Users}
          label={t("Total Active Agents", "कुल सक्रिय एजेंट")}
          value="161"
          color="green"
        />
        <StatCard
          icon={Activity}
          label={t("IVRS Hits", "आईवीआरएस हिट्स")}
          value="47,320"
          color="purple"
          sublabel={t("Data for: 07 Jul 2026", "डेटा दिनांक: 07 जुलाई 2026")}
        />
        <StatCard
          icon={Lock}
          label={t("Role Logins", "भूमिका लॉगिन")}
          value={`${t("Manager", "प्रबंधक")}: 3/5`}
          color="blue"
          sublabel={`${t("Supervisor", "पर्यवेक्षक")}: 6/31`}
        />
        <StatCard
          icon={PhoneCall}
          label={t("In-Bound Calls", "इन-बाउंड कॉल")}
          value="8,444"
          color="red"
        />
        <StatCard
          icon={PhoneOutgoing}
          label={t("Out-Bound Calls", "आउट-बाउंड कॉल")}
          value="3,361"
          color="sky"
        />
        <StatCard
          icon={UserCheck}
          label={t("Ready", "तैयार")}
          value="69"
          color="amber"
        />
        <StatCard
          icon={Phone}
          label={t("In-Call", "कॉल पर")}
          value="81"
          color="purple"
        />
        <StatCard
          icon={Settings}
          label={t("Others", "अन्य")}
          value="6"
          color="blue"
        />
        <StatCard
          icon={Coffee}
          label={t("Break", "ब्रेक")}
          value="5"
          color="red"
        />
        <StatCard
          icon={Clock}
          label={t("Longest Call", "सबसे लंबी कॉल")}
          value="00:18:43"
          color="purple"
        />
        <StatCard
          icon={Phone}
          label={t("Avg Talk Time (S)", "औसत बात समय (सेकंड)")}
          value="222.00"
          color="sky"
          sublabel={t("Data for: 07 Jul 2026", "डेटा दिनांक: 07 जुलाई 2026")}
        />
        <StatCard
          icon={Hourglass}
          label={t("Avg Wait Time (S)", "औसत प्रतीक्षा समय (सेकंड)")}
          value="5.67"
          color="amber"
          sublabel={t("Data for: 07 Jul 2026", "डेटा दिनांक: 07 जुलाई 2026")}
        />
      </div>
    </div>
  );
}
