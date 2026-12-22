export default function ElegantLoader({
  subtitle = "Best Glass Work & Interiors in Burhar Since 1990",
}) {
  return (
    <div
      suppressHydrationWarning
      className="glass-ocean-band flex min-h-[75vh] w-full flex-col items-center justify-center px-6 text-center text-ice-50"
    >
      {/* Frosted Glass Prism Ring + RE Emblem */}
      <div
        suppressHydrationWarning
        className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
      >
        <div
          suppressHydrationWarning
          className="animate-lss-spin absolute inset-0 rounded-full border-2 border-dashed border-white/40"
        />
        <div
          suppressHydrationWarning
          className="absolute inset-2 rounded-full border border-glacier-200/30"
        />
        <img
          suppressHydrationWarning
          src="/logo.svg"
          alt="Ravi Enterprises Logo"
          className="h-20 w-20 rounded-full object-contain shadow-glass sm:h-24 sm:w-24"
        />
      </div>

      {/* Brand Title */}
      <p
        suppressHydrationWarning
        className="mt-6 font-serif text-2xl font-medium tracking-[0.14em] text-ice-50 sm:text-3xl"
      >
        RAVI ENTERPRISES
      </p>
      <p
        suppressHydrationWarning
        className="mt-1.5 text-xs uppercase tracking-[0.24em] text-glacier-200"
      >
        {subtitle}
      </p>

      {/* Crystal Shimmer Progress Bar */}
      <div
        suppressHydrationWarning
        className="mt-6 h-0.5 w-48 overflow-hidden rounded-full bg-white/15 sm:w-56"
      >
        <div
          suppressHydrationWarning
          className="animate-lss-bar h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
        />
      </div>
    </div>
  );
}
