import React from "react";
import { Activity } from "lucide-react";

export default function ReadOnlyNotice({ t }) {
  return (
    <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-xl p-4 flex items-center gap-3">
      <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
      <div>
        <div className="font-medium text-sm text-blue-900 dark:text-blue-100">
          {t("Agent View - Read Only", "एजेंट दृश्य - केवल पठन")}
        </div>
        <p className="text-xs text-muted-foreground">
          {t(
            "You are viewing your personal scorecard. Shift management and agent administration are available to supervisors only.",
            "आप अपना व्यक्तिगत स्कोरकार्ड देख रहे हैं। शिफ्ट प्रबंधन और एजेंट प्रशासन केवल पर्यवेक्षकों के लिए उपलब्ध हैं।",
          )}
        </p>
      </div>
    </div>
  );
}
