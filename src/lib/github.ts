import snapshot from "@/data/contributions-snapshot.json";

export type ContributionDay = { date: string; level: number };
export type ContributionData = { days: ContributionDay[]; total: number | null; capturedAt: string; live: boolean };

export async function getContributions(): Promise<ContributionData> {
  try {
    const response = await fetch("https://github.com/users/abhijit1859/contributions", {
      next: { revalidate: 60 * 60 * 12 },
      headers: { "User-Agent": "abhijit-portfolio/1.0" },
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const html = await response.text();
    const days: ContributionDay[] = [];
    for (const td of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
      const date = td[0].match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = td[0].match(/data-level="([0-4])"/)?.[1];
      if (date && level) days.push({ date, level: Number(level) });
    }
    if (days.length < 300) throw new Error("GitHub calendar was incomplete");
    days.sort((a, b) => a.date.localeCompare(b.date));
    const total = html.match(/([\d,]+)\s+contributions\s+in the last year/)?.[1];
    return { days, total: total ? Number(total.replaceAll(",", "")) : null, capturedAt: new Date().toISOString().slice(0, 10), live: true };
  } catch {
    return { days: snapshot.days, total: snapshot.total, capturedAt: snapshot.capturedAt, live: false };
  }
}
