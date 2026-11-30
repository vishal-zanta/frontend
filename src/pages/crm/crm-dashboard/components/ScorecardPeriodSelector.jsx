import React from "react";

export default function ScorecardPeriodSelector({
  periods,
  scorecardPeriod,
  onPeriodChange,
  t,
}) {
  return (
    <div className="flex items-center gap-1 bg-card border border-border rounded-lg p-0.5 w-fit">
      {Object.entries(periods).map(([key, val]) => (
        <button
          key={key}
          onClick={() => onPeriodChange(key)}
          className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
            scorecardPeriod === key
              ? "bg-primary text-white shadow-sm"
              : "text-muted-foreground hover:bg-muted"
          }`}
        >
          {t(val.label, val.labelHindi)}
        </button>
      ))}
    </div>
  );
}
