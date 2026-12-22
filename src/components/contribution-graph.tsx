import { ArrowUpRight } from "lucide-react";
import { getContributions } from "@/lib/github";

export async function ContributionGraph() {
  const activity = await getContributions();
  const months = activity.days.flatMap((day, index) => day.date.endsWith("-01") ? [{ label: new Date(`${day.date}T00:00:00Z`).toLocaleString("en", { month: "short", timeZone: "UTC" }), week: Math.floor(index / 7) }] : []);
  return <div className="contribution-panel">
    <div className="contribution-head"><div><p className="mini-label">OPEN SOURCE FOOTPRINT</p><h3>Showing up, one commit at a time.</h3></div><a href="https://github.com/abhijit1859" target="_blank" rel="noopener noreferrer" className="inline-link">GitHub profile <ArrowUpRight size={14} /></a></div>
    <div className="contribution-scroll" role="img" aria-label={`GitHub contribution activity for Abhijit Kumar, ${activity.days[0]?.date} through ${activity.days.at(-1)?.date}`}>
      <div className="contribution-months">{months.map(month => <span key={`${month.label}-${month.week}`} style={{ left: month.week * 12 }}>{month.label}</span>)}</div>
      <div className="contribution-grid">{activity.days.map(day => <span key={day.date} className={`contribution-day level-${day.level}`} title={`${day.date} · GitHub activity level ${day.level}`} />)}</div>
    </div>
    <div className="contribution-foot"><span>{activity.total !== null ? activity.live ? `${activity.total.toLocaleString()} contributions in the past year` : `${activity.total.toLocaleString()} contributions in the year ending ${activity.capturedAt}` : "Public GitHub contribution activity"}</span><span>{activity.live ? "Updated from GitHub" : `GitHub snapshot · ${activity.capturedAt}`}</span></div>
  </div>;
}
