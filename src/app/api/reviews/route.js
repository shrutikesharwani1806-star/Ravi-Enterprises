import { NextResponse } from "next/server";
import { tryConnectDatabase } from "@/lib/mongodb";
import Review from "@/models/Review";
import StoreConfig from "@/models/StoreConfig";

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
          ok: false,
          dbConnected: false,
          reviews: [],
          error: dbStatus.error || "Failed to load reviews.",
        },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const [dbReviews, config] = await Promise.all([
      Review.find({}).sort({ createdAt: -1 }).lean(),
      StoreConfig.findOne({ key: "main" }).select("deletedReviewIds").lean(),
    ]);

    const deletedIds = new Set(config?.deletedReviewIds || []);
    const customList = dbReviews
      .filter((r) => !deletedIds.has(r.reviewId))
      .map((r) => ({
        id: r.reviewId,
        name: r.name,
        location: r.location,
        tag: r.tag,
        rating: r.rating,
        quote: r.quote,
      }));

    return NextResponse.json(
      {
        ok: true,
        dbConnected: true,
        reviews: customList,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        dbConnected: false,
        error: err?.message || "Failed to load reviews.",
        reviews: [],
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const quote = String(body.quote || "").trim();
    const location = String(body.location || "Burhar").trim() || "Burhar";
    const tag = String(body.tag || "Showroom Visit").trim() || "Showroom Visit";
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (!name || !quote) {
      return NextResponse.json(
        { ok: false, error: "Name and review message are required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const dbStatus = await tryConnectDatabase(true);
    if (!dbStatus.connected) {
      return NextResponse.json(
        {
          ok: false,
          dbConnected: false,
          error:
            "MongoDB database is unavailable right now. Review could not be saved.",
        },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const reviewId = `rev-${Date.now()}`;
    const created = await Review.create({
      reviewId,
      name,
      location,
      tag,
      rating,
      quote,
    });

    return NextResponse.json(
      {
        ok: true,
        dbConnected: true,
        review: {
          id: created.reviewId,
          name: created.name,
          location: created.location,
          tag: created.tag,
          rating: created.rating,
          quote: created.quote,
        },
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message || "Could not save review." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
