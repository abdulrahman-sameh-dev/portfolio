"use client";

import { useCallback, useEffect, useState } from "react";
import type { UptimeReport } from "@/lib/uptime";

const DEFAULT_INTERVAL_MS = 60_000;

export function useUptime(intervalMs: number = DEFAULT_INTERVAL_MS) {
  const [report, setReport] = useState<UptimeReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchReport = useCallback(async () => {
    try {
      const res = await fetch("/api/uptime", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as UptimeReport;
      setReport(data);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const sync = () => void fetchReport();
    const timeout = window.setTimeout(sync, 0);
    const interval = window.setInterval(sync, intervalMs);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [fetchReport, intervalMs]);

  return { report, loading, error, refetch: fetchReport };
}
