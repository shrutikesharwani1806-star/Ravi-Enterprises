"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, ExternalLink, QrCode } from "lucide-react";
import { STORE_INFO } from "@/data/catalog";

function buildReviewTargetUrl(baseUrl) {
  const cleanBase = String(baseUrl || "")
    .trim()
    .replace(/\/+$/, "");
  if (!cleanBase) return "";
  return `${cleanBase}/?review=1#customer-reviews`;
}

export default function ReviewsQrCard({
  compact = false,
  allowCustomUrl = false,
}) {
  const [siteUrl, setSiteUrl] = useState(
    (
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://www.ravienterprisesre.com"
    ).replace(/\/+$/, "")
  );
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location?.origin) {
      const host = window.location.hostname;
      if (host && host !== "localhost" && host !== "127.0.0.1") {
        setSiteUrl(window.location.origin);
      }
    }
  }, []);

  const targetUrl = buildReviewTargetUrl(siteUrl);

  useEffect(() => {
    let active = true;
    if (!targetUrl) {
      setQrDataUrl("");
      return;
    }
    QRCode.toDataURL(targetUrl, {
      width: 520,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#122127",
        light: "#ffffff",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [targetUrl]);

  const handleCopy = async () => {
    if (!targetUrl) return;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleDownloadPoster = async () => {
    if (!qrDataUrl || typeof document === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 960;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#1c333c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#a8c5ce";
    ctx.lineWidth = 6;
    ctx.strokeRect(26, 26, canvas.width - 52, canvas.height - 52);

    ctx.textAlign = "center";
    ctx.fillStyle = "#d9edf2";
    ctx.font = "600 22px Georgia, serif";
    ctx.fillText("RAVI ENTERPRISES • NEW KAANCH GHAR", 360, 102);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 36px Georgia, serif";
    ctx.fillText("Scan to Share Your Review", 360, 158);

    ctx.fillStyle = "#c8dce2";
    ctx.font = "400 18px sans-serif";
    ctx.fillText(
      "Glass Work • Plywood • Laminates • Modular Kitchens • Hardware",
      360,
      200
    );

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(140, 240, 440, 440);

    const qrImg = new Image();
    qrImg.onload = () => {
      ctx.drawImage(qrImg, 165, 265, 390, 390);

      ctx.fillStyle = "#d9edf2";
      ctx.font = "600 20px Georgia, serif";
      ctx.fillText("Near NDC College, Hardi Road, Ward No-3, Burhar", 360, 755);

      ctx.fillStyle = "#ffffff";
      ctx.font = "400 17px sans-serif";
      ctx.fillText(
        "10:00 AM – 8:30 PM (Friday Closed) • Phone: 8251000026",
        360,
        795
      );

      ctx.fillStyle = "#a8c5ce";
      ctx.font = "400 15px monospace";
      ctx.fillText(targetUrl.slice(0, 62), 360, 855);

      const link = document.createElement("a");
      link.download = "ravi-enterprises-reviews-qr.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
    qrImg.src = qrDataUrl;
  };

  return (
    <div
      className={`glass-surface-dark rounded-3xl text-ice-50 ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <div className="shrink-0 rounded-2xl border-2 border-white/50 bg-white p-3 text-center shadow-card">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Scan QR code to open Ravi Enterprises customer reviews"
              className={compact ? "h-36 w-36" : "h-44 w-44 sm:h-48 sm:w-48"}
            />
          ) : (
            <div
              className={`flex items-center justify-center bg-ice-100 text-ocean-900 ${
                compact ? "h-36 w-36" : "h-44 w-44 sm:h-48 sm:w-48"
              }`}
            >
              <QrCode className="h-10 w-10 animate-pulse" />
            </div>
          )}
          <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ocean-950">
            Scan for Reviews
          </p>
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-glacier-200">
            Showroom Counter Review QR
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-white">
            Scan &amp; Rate Your Experience
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ice-200/80">
            Customers at {STORE_INFO.name} can scan this QR code with any mobile
            camera to jump directly to Customer Reviews and submit feedback
            without logging in.
          </p>

          {allowCustomUrl && (
            <div className="mt-3 text-left">
              <label className="block text-[11px] font-medium uppercase tracking-wider text-glacier-200">
                Website Domain for QR Link
              </label>
              <input
                type="url"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                placeholder="https://www.ravienterprisesre.com"
                className="mt-1 w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-ice-200/40 focus:border-white focus:outline-none"
              />
            </div>
          )}

          <p className="mt-3 truncate rounded-xl border border-white/20 bg-ocean-950/60 px-3 py-2 font-mono text-[11px] text-glacier-200">
            {targetUrl}
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            <button
              type="button"
              onClick={handleDownloadPoster}
              disabled={!qrDataUrl}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ocean-950 transition hover:bg-ice-100 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Printable QR</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-2 text-xs font-semibold text-ice-50 transition hover:bg-white/20"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Review URL</span>
                </>
              )}
            </button>

            <a
              href="/?review=1#customer-reviews"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium text-glacier-200 transition hover:bg-white/10"
            >
              <span>Open Reviews</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
