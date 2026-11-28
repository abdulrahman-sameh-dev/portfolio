export type UptimeTarget = {
  id: string;
  name: string;
  url: string;
};

export type UptimeCheck = {
  id: string;
  name: string;
  url: string;
  up: boolean;
  statusCode: number | null;
  latencyMs: number | null;
  error: string | null;
};

export type UptimeOverall = "operational" | "degraded" | "down";

export type UptimeReport = {
  overall: UptimeOverall;
  upCount: number;
  total: number;
  checkedAt: string;
  checks: UptimeCheck[];
};

export const UPTIME_TARGETS: UptimeTarget[] = [
  { id: "portfolio", name: "Portfolio", url: "https://abdulrahman-sameh-dev.vercel.app" },
  { id: "dark-hub", name: "Dark Hub", url: "https://darkhub.dev" },
  { id: "sonbol", name: "Sonbol", url: "https://sonbol-self.vercel.app" },
  { id: "zitsy-store", name: "Zitsy Store", url: "https://zitsy.darkhub.dev" },
  { id: "mailflare", name: "Mailflare Email", url: "https://mailflare.darkhub-dev.workers.dev" },
];

const TTL_MS = 60_000;
const TIMEOUT_MS = 6_000;

async function checkTarget(target: UptimeTarget): Promise<UptimeCheck> {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(target.url, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
      headers: { "User-Agent": "portfolio-uptime-check/1.0" },
    });
    // Any HTTP response below 500 means the system is reachable and serving.
    const up = res.status < 500;
    return {
      id: target.id,
      name: target.name,
      url: target.url,
      up,
      statusCode: res.status,
      latencyMs: Date.now() - started,
      error: up ? null : `HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      id: target.id,
      name: target.name,
      url: target.url,
      up: false,
      statusCode: null,
      latencyMs: Date.now() - started,
      error: err instanceof Error && err.name === "AbortError" ? "timeout" : "unreachable",
    };
  } finally {
    clearTimeout(timer);
  }
}

let cache: { at: number; report: UptimeReport } | null = null;

export async function getUptimeReport(force = false): Promise<UptimeReport> {
  const now = Date.now();
  if (!force && cache && now - cache.at < TTL_MS) {
    return cache.report;
  }

  const checks = await Promise.all(UPTIME_TARGETS.map(checkTarget));
  const upCount = checks.filter((c) => c.up).length;
  const overall: UptimeOverall =
    upCount === checks.length ? "operational" : upCount === 0 ? "down" : "degraded";

  const report: UptimeReport = {
    overall,
    upCount,
    total: checks.length,
    checkedAt: new Date().toISOString(),
    checks,
  };

  cache = { at: now, report };
  return report;
}
