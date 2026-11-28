"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { SystemStatusStrip } from "@/components/SystemStatusStrip";
import { useUptime } from "@/lib/hooks/use-uptime";
import type { UptimeOverall } from "@/lib/uptime";

const overallBanner: Record<
  UptimeOverall,
  { text: string; classes: string; dot: string }
> = {
  operational: {
    text: "All systems operational",
    classes: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-500",
  },
  degraded: {
    text: "Partial outage — some systems are down",
    classes: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
  down: {
    text: "Major outage — all systems unreachable",
    classes: "border-red-500/30 bg-red-500/10 text-red-300",
    dot: "bg-red-500",
  },
};

function timeAgo(iso: string): string {
  const seconds = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ago`;
}

function hostOf(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export default function StatusPage() {
  const { report, loading } = useUptime();

  return (
    <section className="border border-zinc-800/80 rounded-3xl overflow-hidden bg-zinc-900/3">
      <div className="flex items-center justify-between px-5 md:px-6 py-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500/30" />
            <span className="w-2 h-2 rounded-full bg-yellow-500/30" />
            <span className="w-2 h-2 rounded-full bg-green-500/30" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            System Status
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-wider text-zinc-400">Live</span>
      </div>

      <div className="relative bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-size-[40px_40px]">
        <div className="relative z-10 p-6 md:p-10 lg:p-12">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Status</h1>
            <p className="text-zinc-400 mb-8 max-w-xl">
              Live up/down checks for every running system, straight from this server.
              Checks run on every request and are cached for 60 seconds.
            </p>
          </motion.div>

          {loading && !report ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/20 px-5 py-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
              Checking systems…
            </div>
          ) : report ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`flex items-center gap-3 rounded-xl border px-5 py-4 mb-6 ${overallBanner[report.overall].classes}`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${overallBanner[report.overall].dot}`} />
                <span className="font-medium">{overallBanner[report.overall].text}</span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-widest opacity-70">
                  {report.upCount}/{report.total} up · checked {timeAgo(report.checkedAt)}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="divide-y divide-zinc-800/70 rounded-xl border border-zinc-800/80 bg-zinc-900/10"
              >
                {report.checks.map((check) => (
                  <div key={check.id} className="flex items-center gap-4 px-5 py-4">
                    <span className="relative flex h-2.5 w-2.5">
                      {check.up && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                      )}
                      <span
                        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          check.up ? "bg-emerald-500" : "bg-red-500"
                        }`}
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="font-medium text-zinc-100">{check.name}</div>
                      <div className="font-mono text-[10px] tracking-wider text-zinc-500 truncate">
                        {hostOf(check.url)}
                      </div>
                    </div>
                    <div className="ml-auto flex items-center gap-4">
                      {check.latencyMs !== null && (
                        <span className="hidden sm:inline font-mono text-[10px] tracking-widest text-zinc-500">
                          {check.latencyMs}MS
                        </span>
                      )}
                      <span
                        className={`font-mono text-[10px] uppercase tracking-widest rounded-full border px-3 py-1 ${
                          check.up
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-red-500/30 bg-red-500/10 text-red-300"
                        }`}
                      >
                        {check.up ? "UP" : "DOWN"}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                A system is UP when it answers over HTTP within 6 seconds. Refreshes automatically every 60 seconds.
              </p>
            </>
          ) : (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/20 px-5 py-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
              Status check unavailable right now.
            </div>
          )}

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <Button asChild variant="ghost" className="mt-8 text-zinc-400 hover:text-white px-0">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to index
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>

      <SystemStatusStrip stackLabel="NEXT.JS 16" />
    </section>
  );
}
