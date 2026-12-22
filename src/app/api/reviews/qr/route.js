import { NextResponse } from "next/server";
import QRCode from "qrcode";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const customUrl = request.nextUrl.searchParams.get("url");
    const proto = request.headers.get("x-forwarded-proto") || "https";
    const host = request.headers.get("host") || "";
    const isLocalHost =
      !host || host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      (!isLocalHost ? `${proto}://${host}` : "https://ravienterprisesre.com");

    const targetUrl = customUrl
      ? customUrl
      : `${origin.replace(/\/+$/, "")}/?review=1#customer-reviews`;

    const pngBuffer = await QRCode.toBuffer(targetUrl, {
      type: "png",
      width: 520,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#0b2530",
        light: "#ffffff",
      },
    });

    return new NextResponse(pngBuffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
        "Content-Disposition": 'inline; filename="ravi-enterprises-reviews-qr.png"',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Could not generate QR code." },
      { status: 500 }
    );
  }
}
