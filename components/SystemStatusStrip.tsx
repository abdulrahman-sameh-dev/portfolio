"use client";

import Link from "next/link";
import { useUptime } from "@/lib/hooks/use-uptime";
import type { UptimeOverall } from "@/lib/uptime";

const pingColor: Record<UptimeOverall, string> = {
  operational: "bg-emerald-400",
  degraded: "bg-amber-400",
  down: "bg-red-500",
};

const dotColor: Record<UptimeOverall, string> = {
  operational: "bg-emerald-500",
  degraded: "bg-amber-400",
  down: "bg-red-500",
};

const labelColor: Record<UptimeOverall, string> = {
  operational: "text-emerald-400",
  degraded: "text-amber-300",
  down: "text-red-400",
};

const stateLabel: Record<UptimeOverall, string> = {
  operational: "OPERATIONAL",
  degraded: "DEGRADED",
  down: "OUTAGE",
};

export function SystemStatusStrip({
  stackLabel = "NEXT.JS 16",
  intervalMs,
}: {
  stackLabel?: string;
  intervalMs?: number;
}) {
  const { report, loading } = useUptime(intervalMs);

  if (loading && !report) {
    return (
      <div className="flex items-center justify-between px-6 md:px-10 py-3 border-t border-zinc-800/60 bg-zinc-900/10">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-500 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-600" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
            STATUS: CHECKING
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            <span className="text-zinc-400">STACK:</span> {stackLabel}
          </span>
        </div>
      </div>
    );
  }

  const overall: UptimeOverall = report?.overall ?? "degraded";
  const upCount = report?.upCount ?? 0;
  const total = report?.total ?? 0;

  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-3 border-t border-zinc-800/60 bg-zinc-900/10">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full ${pingColor[overall]} opacity-75`}
          />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor[overall]}`} />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400">
          STATUS: <span className={labelColor[overall]}>{stateLabel[overall]}</span>
        </span>
      </div>
      <div className="hidden sm:flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="text-zinc-300">STACK:</span> {stackLabel}
        </span>
        <span className="font-mono text-[10px] text-zinc-400">{"//"}</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="text-zinc-300">SYSTEMS:</span> {upCount}/{total} UP
        </span>
        <span className="font-mono text-[10px] text-zinc-400">{"//"}</span>
        <Link
          href="/status"
          className="font-mono text-[10px] uppercase tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          DETAILS →
        </Link>
      </div>
    </div>
  );
}
