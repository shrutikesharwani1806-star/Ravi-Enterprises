"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  MessageSquarePlus,
  QrCode,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";
import ReviewsQrCard from "@/components/ReviewsQrCard";
import { useStore } from "@/context/StoreContext";

function ReviewCard({ item, isAdmin, onDelete, isFlowMode = false }) {
  return (
    <div
      className={
        isFlowMode
          ? "w-[82vw] max-w-[360px] shrink-0 pr-4 sm:w-[44vw] sm:max-w-[360px] lg:w-[27vw] lg:max-w-[380px]"
          : "h-full"
      }
    >
      <div className="glass-surface-light relative flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-1 items-center justify-center gap-1 text-ocean-800">
              {[...Array(item.rating || 5)].map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                aria-label={`Delete review by ${item.name}`}
                title="Admin: Delete this review"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-red-300 bg-red-50 px-2.5 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
              >
                <Trash2 className="h-3 w-3" />
                <span>Delete</span>
              </button>
            )}
          </div>
          <p className="mt-4 text-center font-serif text-base italic leading-relaxed text-ocean-950 sm:text-lg">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 border-t border-ocean-900/10 pt-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ocean-900 font-serif text-sm font-semibold text-white">
            {String(item.name || "R")
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-ocean-950">{item.name}</p>
            <p className="text-xs text-ink-muted">
              {item.location} • {item.tag}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const {
    reviews,
    reviewsLoaded,
    reviewsDbConnected,
    reviewsError,
    refreshReviews,
    retryDatabaseConnection,
    addReview,
    deleteReview,
    isAdmin,
    currentUser,
  } = useStore();
  const [retrying, setRetrying] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("Burhar");
  const [tag, setTag] = useState("Glass & Interior Work");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedNote, setSubmittedNote] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (
      params.get("review") === "1" ||
      window.location.hash === "#customer-reviews"
    ) {
      if (params.get("review") === "1") {
        setShowForm(true);
      }
      const el = document.getElementById("customer-reviews");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, []);

  const handleOpenForm = () => {
    if (!showForm && currentUser?.name && !name) {
      setName(currentUser.name);
    }
    setShowForm(!showForm);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim() || submitting) return;

    setSubmitting(true);
    const saved = await addReview({ name, location, tag, rating, quote });
    setSubmitting(false);
    if (saved) {
      setName("");
      setQuote("");
      setShowForm(false);
      setSubmittedNote(true);
      setTimeout(() => setSubmittedNote(false), 3500);
    }
  };

  const handleRetryReviews = async () => {
    if (retrying) return;
    setRetrying(true);
    await Promise.all([refreshReviews(true), retryDatabaseConnection?.()]);
    setRetrying(false);
  };

  return (
    <section
      id="customer-reviews"
      className="glass-mist-band section-band-compact royal-section-py relative text-ocean-950"
    >
      <div className="glass-dot-matrix-dark pointer-events-none absolute inset-0 opacity-20" />
      <div className="royal-container relative">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean-700">
              Customer Reviews
            </p>
            <h2 className="fluid-section-title mt-2 font-serif font-medium text-ocean-950">
              Trusted Across Burhar Since 1990
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-end">
            <button
              type="button"
              onClick={() => setShowQr((prev) => !prev)}
              suppressHydrationWarning
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                showQr
                  ? "border-ocean-900 bg-ocean-950 text-white"
                  : "border-ocean-900/20 bg-white/70 text-ocean-950 hover:bg-ocean-900 hover:text-white"
              }`}
            >
              <QrCode className="h-4 w-4" />
              <span>{showQr ? "Hide Review QR" : "Reviews QR"}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenForm}
              suppressHydrationWarning
              className="inline-flex items-center gap-2 rounded-full border border-ocean-900/20 bg-white/70 px-4 py-2.5 text-xs font-semibold text-ocean-950 transition hover:bg-ocean-900 hover:text-white"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>{showForm ? "Close Form" : "Write a Review"}</span>
            </button>
          </div>
        </div>

        {showQr && (
          <div className="mt-6">
            <ReviewsQrCard />
          </div>
        )}

        {submittedNote && (
          <div className="glass-surface-light mt-4 rounded-2xl px-4 py-3 text-xs font-medium text-ocean-950">
            Thank you for sharing your review for Ravi Enterprises!
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="glass-surface-light mt-6 rounded-3xl p-5 sm:p-6"
          >
            <h3 className="font-serif text-2xl font-medium text-ocean-950">
              Share Your Showroom Experience
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Open to all visitors — no login required to share a review.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="rounded-xl border border-ocean-900/20 bg-white/85 px-3.5 py-2 text-sm focus:border-ocean-800 focus:outline-none"
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City / Area (e.g. Burhar)"
                className="rounded-xl border border-ocean-900/20 bg-white/85 px-3.5 py-2 text-sm focus:border-ocean-800 focus:outline-none"
              />
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Product (e.g. Glass Work, Plywood, Kitchen)"
                className="rounded-xl border border-ocean-900/20 bg-white/85 px-3.5 py-2 text-sm focus:border-ocean-800 focus:outline-none"
              />
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-xl border border-ocean-900/20 bg-white/85 px-3.5 py-2 text-sm focus:border-ocean-800 focus:outline-none"
              >
                <option value={5}>5 Stars — Excellent</option>
                <option value={4}>4 Stars — Very Good</option>
                <option value={3}>3 Stars — Good</option>
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Write about our glass work, plywood/laminate quality, timely dispatch, and reliable rates..."
              className="mt-4 w-full rounded-xl border border-ocean-900/20 bg-white/85 px-3.5 py-2.5 text-sm focus:border-ocean-800 focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="mt-3 rounded-full bg-ocean-950 px-6 py-2.5 text-xs font-semibold text-white hover:bg-ocean-800 disabled:opacity-60"
            >
              {submitting ? "Saving Review..." : "Submit Customer Review"}
            </button>
          </form>
        )}

        {reviews.length > 3 ? (
          <div className="relative mt-[4.5vh] overflow-hidden py-1">
            <div
              style={{
                "--lss-flow-duration": `${Math.max(24, reviews.length * 7)}s`,
              }}
              className="animate-lss-category-flow items-stretch"
            >
              <div className="flex shrink-0 items-stretch">
                {reviews.map((item) => (
                  <ReviewCard
                    key={`rail-a-${item.id}`}
                    item={item}
                    isAdmin={isAdmin}
                    onDelete={deleteReview}
                    isFlowMode
                  />
                ))}
              </div>
              <div className="flex shrink-0 items-stretch" aria-hidden="true">
                {reviews.map((item) => (
                  <ReviewCard
                    key={`rail-b-${item.id}`}
                    item={item}
                    isAdmin={isAdmin}
                    onDelete={deleteReview}
                    isFlowMode
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] font-medium text-ink-muted">
              Showing {reviews.length} live patron reviews • Moves right to left (hover to pause)
            </p>
          </div>
        ) : reviews.length > 0 ? (
          <div className="mt-[4.5vh] grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[2vw]">
            {reviews.map((item) => (
              <ReviewCard
                key={item.id}
                item={item}
                isAdmin={isAdmin}
                onDelete={deleteReview}
              />
            ))}
          </div>
        ) : !reviewsLoaded ? (
          <div className="glass-surface-light mt-[4.5vh] rounded-3xl px-6 py-10 text-center">
            <p className="font-serif text-xl text-ocean-950">
              Loading Customer Reviews...
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Fetching live feedback from Ravi Enterprises database.
            </p>
          </div>
        ) : reviewsDbConnected === false ? (
          <div className="glass-surface-light mt-[4.5vh] rounded-3xl border border-amber-500/30 px-6 py-10 text-center">
            <AlertCircle className="mx-auto h-7 w-7 text-amber-700" />
            <p className="mt-3 font-serif text-xl text-ocean-950">
              Reviews Could Not Be Fetched From MongoDB
            </p>
            <p className="mx-auto mt-1.5 max-w-xl text-xs text-ink-muted">
              {reviewsError ||
                "MongoDB Atlas is currently unreachable. If your internet IP changed, whitelist your IP or 0.0.0.0/0 in Atlas Network Access."}
            </p>
            <button
              type="button"
              onClick={handleRetryReviews}
              disabled={retrying}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-ocean-800 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`} />
              <span>{retrying ? "Retrying..." : "Retry Fetching Reviews"}</span>
            </button>
          </div>
        ) : (
          <div className="glass-surface-light mt-[4.5vh] rounded-3xl px-6 py-10 text-center">
            <p className="font-serif text-xl text-ocean-950">
              Share Your Experience with Ravi Enterprises
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Be the first customer to share feedback on our glass work, plywood,
              laminates, and modular kitchens using &ldquo;Write a Review&rdquo;
              above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
