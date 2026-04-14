import { formatDistanceToNow, format, isToday, isYesterday } from "date-fns";

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K`;
  return xp.toString();
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  if (isToday(d)) return "Today";
  if (isYesterday(d)) return "Yesterday";
  return format(d, "MMM d");
}

export function formatRelative(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function formatWeight(weight: number, unit: "kg" | "lbs" = "kg"): string {
  return `${weight}${unit}`;
}

export function formatStreak(streak: number): string {
  if (streak === 0) return "Start today!";
  if (streak === 1) return "1 day";
  return `${streak} days`;
}
