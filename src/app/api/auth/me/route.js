import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { tryConnectDatabase } from "@/lib/mongodb";
import { clearSessionCookie, getSessionUser } from "@/lib/auth";
import User from "@/models/User";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
};

export async function GET(request) {
  try {
    const session = await getSessionUser(request);
    const forceRetry =
      new URL(request.url).searchParams.get("retry") === "1";
    const dbStatus = await tryConnectDatabase(forceRetry);

    if (!dbStatus.connected) {
      return NextResponse.json(
        {
          ok: true,
          dbConnected: false,
          error:
            dbStatus.error ||
            "MongoDB Atlas unavailable — add your IP (or 0.0.0.0/0) in Atlas Network Access.",
          user: session
            ? {
                id: session.id,
                name: session.name,
                email: session.email,
                role: session.role === "admin" ? "admin" : "user",
              }
            : null,
          userCount: null,
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    const userCount = await User.countDocuments();

    if (!session?.id) {
      return NextResponse.json(
        {
          ok: true,
          dbConnected: true,
          user: null,
          userCount,
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const dbUser = mongoose.Types.ObjectId.isValid(session.id)
      ? await User.findById(session.id).select("name email phone role")
      : null;

    if (!dbUser) {
      const response = NextResponse.json(
        {
          ok: true,
          dbConnected: true,
          user: null,
          userCount,
        },
        { headers: NO_STORE_HEADERS }
      );
      clearSessionCookie(response, request);
      return response;
    }

    return NextResponse.json(
      {
        ok: true,
        dbConnected: true,
        userCount,
        user: {
          id: dbUser._id.toString(),
          name: dbUser.name,
          email: dbUser.email,
          phone: dbUser.phone,
          role: dbUser.role === "admin" ? "admin" : "user",
        },
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, dbConnected: false, error: err.message, user: null, userCount: null },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
}
