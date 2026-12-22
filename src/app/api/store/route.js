import { NextResponse } from "next/server";
import { tryConnectDatabase } from "@/lib/mongodb";
import { readAndPurgeStoreState } from "@/lib/storeServer";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
};

export async function GET(request) {
  try {
    const forceRetry =
      new URL(request.url).searchParams.get("retry") === "1";
    const dbStatus = await tryConnectDatabase(forceRetry);
    if (!dbStatus.connected) {
      return NextResponse.json(
        {
          ok: true,
          dbConnected: false,
          state: null,
          error:
            dbStatus.error ||
            "MongoDB Atlas unavailable — check Atlas IP Whitelist (Network Access).",
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }
    const state = await readAndPurgeStoreState();
    return NextResponse.json(
      { ok: true, dbConnected: true, state },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: true,
        dbConnected: false,
        state: null,
        error: err.message || "Failed to load store state.",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }
}
