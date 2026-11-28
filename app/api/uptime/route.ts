import { NextResponse } from "next/server";
import { getUptimeReport } from "@/lib/uptime";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const report = await getUptimeReport();
  return NextResponse.json(report, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
