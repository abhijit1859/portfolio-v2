import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { getContributions } from "@/lib/github";

export async function ContributionGraph() {
  const activity = await getContributions();
  const { days } = activity;
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const period = activity.live ? "the past year" : `the year ending ${activity.capturedAt}`;

  return <>
    <div className="section-heading-row">
      <div>
        <h2 id="activity-heading">GitHub activity<span className="section-period">.</span></h2>
        <p>{activity.total === null ? "Public contribution activity" : `${activity.total.toLocaleString()} contributions in ${period}`}</p>
      </div>
      <a className="section-side-link" href="https://github.com/abhijit1859" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub profile <ArrowUpRight size={14} /></a>
    </div>
    <div className="contribution-panel">
      <div className="contribution-scroll">
        <div className="contribution-calendar" style={{ "--weeks": weeks } as CSSProperties}>
          <div className="contribution-months" aria-hidden="true">
            {days.map((day, index) => {
              const week = Math.floor((offset + index) / 7);
              if (!day.date.endsWith("-01") || week >= weeks - 1) return null;
              return <span key={day.date} style={{ gridColumnStart: week + 1 }}>{new Date(day.date).toLocaleString("en", { month: "short", timeZone: "UTC" })}</span>;
            })}
          </div>
          <div className="contribution-grid" role="img" aria-label={`Daily GitHub activity from ${days[0].date} through ${days[days.length - 1].date}`}>
            {days.map((day, index) => <span key={day.date} style={index === 0 ? { gridRowStart: offset + 1 } : undefined} className={`contribution-day level-${day.level}`} title={`${day.date} · GitHub activity level ${day.level}`} />)}
          </div>
        </div>
      </div>
      <div className="contribution-foot">
        <span>{activity.live ? "Updated from GitHub" : `GitHub snapshot · ${activity.capturedAt}`}</span>
        <span className="contribution-legend">Less {[0, 1, 2, 3, 4].map(level => <i key={level} className={`contribution-day level-${level}`} />)} More</span>
      </div>
    </div>
  </>;
}
