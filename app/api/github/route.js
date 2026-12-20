import { NextResponse } from 'next/server';

const GITHUB_USERNAME = 'mahtabhussainofficial';

function buildFallbackData() {
  const today = new Date();
  const days = [];
  const totalDays = 53 * 7;

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    // Deterministic subtle pattern for fallback
    const seed = (d.getDate() * 17 + d.getMonth() * 31 + i) % 19;
    let level = 0;
    let count = 0;
    if (seed > 15) {
      level = 4;
      count = 9 + (seed % 5);
    } else if (seed > 12) {
      level = 3;
      count = 5 + (seed % 4);
    } else if (seed > 9) {
      level = 2;
      count = 3 + (seed % 2);
    } else if (seed > 6) {
      level = 1;
      count = 1 + (seed % 2);
    }
    days.push({ date: iso, count, level });
  }

  return summarizeDays(days, false);
}

function summarizeDays(days, live, parsedTotal = null) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  let computedTotal = 0;
  let activeDays = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  let busiestDay = { count: 0, date: '' };

  for (const day of sorted) {
    computedTotal += day.count;
    if (day.count > 0) {
      activeDays += 1;
      currentStreak += 1;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
      if (day.count > busiestDay.count) {
        busiestDay = { count: day.count, date: day.date };
      }
    } else {
      currentStreak = 0;
    }
  }

  // Group into weeks starting on Sunday
  const weeks = [];
  if (sorted.length > 0) {
    const firstDate = new Date(`${sorted[0].date}T00:00:00Z`);
    const leadingEmpty = firstDate.getUTCDay();
    let currentWeek = Array.from({ length: leadingEmpty }, () => null);

    for (const day of sorted) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      weeks.push(currentWeek);
    }
  }

  return {
    username: GITHUB_USERNAME,
    total: parsedTotal !== null ? parsedTotal : computedTotal,
    busiestDay,
    longestStreak,
    activeDays,
    weeks: weeks.slice(-53),
    live,
  };
}

function parseGitHubContributions(html) {
  // Extract total from heading: e.g. "412 contributions in the last year"
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const parsedTotal = totalMatch ? parseInt(totalMatch[1].replace(/,/g, ''), 10) : null;

  // Map tooltip id -> count
  const tooltipCounts = new Map();
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tMatch;
  while ((tMatch = tooltipRegex.exec(html)) !== null) {
    const id = tMatch[1];
    const text = tMatch[2].trim();
    const numMatch = text.match(/^(\d+)\s+contribution/i);
    tooltipCounts.set(id, numMatch ? parseInt(numMatch[1], 10) : 0);
  }

  // Extract td cells with data-date and data-level
  const days = [];
  const tdRegex = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/gi;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const date = tdMatch[1];
    const idMatch = tag.match(/id="([^"]+)"/);
    const levelMatch = tag.match(/data-level="(\d)"/);
    const level = levelMatch ? parseInt(levelMatch[1], 10) : 0;

    let count = 0;
    if (idMatch && tooltipCounts.has(idMatch[1])) {
      count = tooltipCounts.get(idMatch[1]);
    } else if (level > 0) {
      // Fallback estimate if tooltip absent
      count = level === 1 ? 1 : level === 2 ? 3 : level === 3 ? 6 : 10;
    }

    days.push({ date, count, level });
  }

  if (days.length === 0) {
    return null;
  }

  return summarizeDays(days, true, parsedTotal);
}

export async function GET() {
  try {
    const res = await fetch(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; PortfolioSite/1.0)',
          Accept: 'text/html',
        },
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return NextResponse.json(buildFallbackData());
    }

    const html = await res.text();
    const parsed = parseGitHubContributions(html);

    if (!parsed) {
      return NextResponse.json(buildFallbackData());
    }

    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json(buildFallbackData());
  }
}
