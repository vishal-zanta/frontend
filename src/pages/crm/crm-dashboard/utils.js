/**
 * Computes percentage trend between previous and current numeric values.
 * Hides trend when previous is 0 or missing.
 */
export function getTrendData(previous, current) {
  if (
    previous == null ||
    current == null ||
    previous <= 0 ||
    Number.isNaN(previous) ||
    Number.isNaN(current)
  ) {
    return { trend: null, trendValue: null };
  }

  const diffPercent = Math.round(((current - previous) / previous) * 100);
  if (diffPercent === 0) {
    return { trend: null, trendValue: 0 };
  }

  return {
    trend: diffPercent > 0 ? "up" : "down",
    trendValue: Math.abs(diffPercent),
  };
}

/**
 * Formats average talk time from total seconds and call count as "Xm Ys" or "Ys".
 */
export function formatAvgTalkTime(totalSeconds = 0, count = 0) {
  if (!count || count <= 0 || !totalSeconds || totalSeconds <= 0) {
    return "0s";
  }
  const avgSeconds = Math.round(totalSeconds / count);
  const mins = Math.floor(avgSeconds / 60);
  const secs = avgSeconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}
