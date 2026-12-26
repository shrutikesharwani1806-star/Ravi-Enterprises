"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import {
  ALL_PRODUCTS_SERVICES_LIST,
  CATEGORIES,
  STORE_INFO,
} from "@/data/catalog";
import { matchesDressSearch } from "@/lib/searchHelpers";
import { useStore } from "@/context/StoreContext";

const QUICK_SEARCH_TAGS = [
  "Glass Work",
  "Century Plywood",
  "Virgo Laminate",
  "Charcoal Louvers",
  "Sleek & Hettich Kitchen",
  "Door Handles",
  "Mortise Lock",
  "Kutchina Chimney",
  "SS Glass Railing",
  "Fevicol",
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    searchOpen,
    setSearchOpen,
    dresses,
    categoriesList,
    isLoggedIn,
    isAdmin,
    currentUser,
    logoutUser,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [catalogMenuOpen, setCatalogMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMobileOpen(false);
    setMobileCollectionsOpen(false);
    setCatalogMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: "Interior Guide", href: "/styling-guide" },
    { label: "Our Story", href: "/our-story" },
    { label: "Visit Showroom", href: "/contact" },
  ];

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const trimmedQuery = query.trim();

  const matchingCategories = useMemo(() => {
    if (!trimmedQuery) return [];
    return (categoriesList || CATEGORIES)
      .filter((cat) => matchesDressSearch(cat, trimmedQuery))
      .slice(0, 4);
  }, [categoriesList, trimmedQuery]);

  const matchingDirectory = useMemo(() => {
    if (!trimmedQuery) return [];
    return ALL_PRODUCTS_SERVICES_LIST.filter((entry) =>
      matchesDressSearch(entry, trimmedQuery)
    ).slice(0, 4);
  }, [trimmedQuery]);

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return dresses.filter((p) => matchesDressSearch(p, trimmedQuery)).slice(0, 10);
  }, [dresses, trimmedQuery]);

  const totalMatches =
    searchResults.length + matchingCategories.length + matchingDirectory.length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const clean = query.trim();
    if (!clean) return;
    setSearchOpen(false);
    router.push(`/shop?q=${encodeURIComponent(clean)}`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-ocean-950/95 text-ice-50">
        {/* Top Frosted Info Bar */}
        <div className="w-full border-b border-white/10 bg-ocean-950/80 px-[3vw] py-1.5 text-center text-[9.5px] leading-snug tracking-[0.08em] text-glacier-200 uppercase sm:text-[11px] sm:tracking-[0.16em]">
          {STORE_INFO.showroomAlias} • Hardi Road, Burhar • {STORE_INFO.hours} ({STORE_INFO.closedDay})
        </div>

        <div className="royal-container flex min-h-[60px] items-center justify-between gap-2 py-2 lg:min-h-[7.2vh]">
          {/* Brand Emblem + Wordmark */}
          <Link
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setUserMenuOpen(false);
              setCatalogMenuOpen(false);
            }}
            className="flex items-center gap-2.5 sm:gap-3"
          >
            <img
              src={STORE_INFO.logo}
              alt="Ravi Enterprises Crest Logo"
              decoding="async"
              className="h-10 w-10 shrink-0 rounded-full object-contain shadow-glass sm:h-11 sm:w-11"
            />
            <div className="min-w-0 leading-none">
              <span className="block whitespace-nowrap font-serif text-[15px] font-semibold tracking-[0.06em] text-ice-50 sm:text-xl sm:tracking-[0.1em] lg:text-2xl">
                RAVI ENTERPRISES
              </span>
              <span className="mt-0.5 block truncate text-[8px] font-medium uppercase tracking-[0.18em] text-glacier-200 sm:text-[9px] sm:tracking-[0.26em]">
                New Kaanch Ghar • Burhar
              </span>
            </div>
          </Link>

          {/* Desktop Frosted Pill Center Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-1 backdrop-blur-md lg:flex">
            <Link
              href="/"
              onClick={() => {
                setUserMenuOpen(false);
                setCatalogMenuOpen(false);
              }}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                pathname === "/"
                  ? "bg-white/20 text-white shadow-sm"
                  : "text-ice-100/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              Home
            </Link>

            {/* Products & Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatalogMenuOpen(true)}
              onMouseLeave={() => setCatalogMenuOpen(false)}
            >
              <Link
                href="/shop"
                className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                  pathname.startsWith("/shop") || pathname.startsWith("/product")
                    ? "bg-white/20 text-white shadow-sm"
                    : "text-ice-100/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>Products</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>

              {catalogMenuOpen && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-[22rem] max-w-[85vw] rounded-2xl border border-white/20 bg-ocean-950 p-3 text-ice-50 shadow-[0_24px_55px_-14px_rgba(8,19,24,0.85)]">
                    <Link
                      href="/shop"
                      onClick={() => setCatalogMenuOpen(false)}
                      className="mb-1.5 block rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-glacier-200 hover:bg-white/20 hover:text-white"
                    >
                      Explore All 18+ Products &amp; Services
                    </Link>
                    <div className="h-px bg-white/15" />
                    <div className="mt-1.5 max-h-[60vh] space-y-1 overflow-y-auto">
                      {(categoriesList || CATEGORIES).map((cat) => (
                        <Link
                          key={cat.id}
                          href={
                            cat.parentId
                              ? `/shop?category=${cat.parentId}&sub=${cat.id}`
                              : `/shop?category=${cat.targetCategory || cat.id}`
                          }
                          onClick={() => setCatalogMenuOpen(false)}
                          className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs text-ice-100 transition hover:bg-white/15 hover:text-white ${
                            cat.parentId ? "pl-6" : ""
                          }`}
                        >
                          <span className="truncate font-medium">
                            {cat.parentId ? `↳ ${cat.name}` : cat.name}
                          </span>
                          <span className="shrink-0 text-[10px] text-glacier-200/75">
                            {cat.countLabel}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                  pathname === link.href
                    ? "bg-white/20 text-white shadow-sm"
                    : "text-ice-100/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              suppressHydrationWarning
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-ice-50 backdrop-blur-md transition hover:bg-white/20"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link
                    href="/owner"
                    className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ocean-950 shadow-sm transition hover:bg-ice-100 lg:inline-flex"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Admin Studio</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={async () => {
                    await logoutUser();
                    if (pathname?.startsWith("/owner")) {
                      router.replace("/sign-in");
                    }
                  }}
                  title="Logout"
                  className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-ice-50 transition hover:border-red-300 hover:bg-red-950/60 hover:text-red-200 lg:inline-flex"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((prev) => !prev)}
                    aria-label="Account Menu"
                    title={currentUser?.name || "Account"}
                    className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-ice-50 transition hover:bg-white hover:text-ocean-950"
                  >
                    <User className="h-4 w-4" />
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-ocean-950 bg-emerald-400" />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-white/20 bg-ocean-950 p-2 text-ice-50 shadow-[0_24px_55px_-14px_rgba(8,19,24,0.85)]">
                      <div className="border-b border-white/15 px-3 py-2">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-glacier-200">
                          {isAdmin ? "Signed in as Admin" : "Signed in as Customer"}
                        </p>
                        <p className="truncate text-sm font-medium text-ice-50">
                          {currentUser?.name}
                        </p>
                      </div>
                      {isAdmin && (
                        <Link
                          href="/owner"
                          onClick={() => setUserMenuOpen(false)}
                          className="mt-1.5 block rounded-xl px-3 py-2 text-xs font-medium text-ice-100 transition hover:bg-white/15 hover:text-white"
                        >
                          Owner Admin Studio
                        </Link>
                      )}
                      <Link
                        href="/sign-in"
                        onClick={() => setUserMenuOpen(false)}
                        className="mt-1 block rounded-xl px-3 py-2 text-xs font-medium text-ice-100 transition hover:bg-white/15 hover:text-white"
                      >
                        Switch Account
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          setUserMenuOpen(false);
                          await logoutUser();
                          if (pathname?.startsWith("/owner")) {
                            router.replace("/sign-in");
                          }
                        }}
                        className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-red-200 transition hover:bg-red-950/60"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <Link
                href="/sign-in"
                className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-ocean-950 shadow-sm transition hover:bg-ice-100 lg:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ocean-900 text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                setMobileOpen((prev) => {
                  const next = !prev;
                  if (!next) setMobileCollectionsOpen(false);
                  return next;
                });
              }}
              aria-label="Toggle Menu"
              suppressHydrationWarning
              className="rounded-full border border-white/15 bg-white/10 p-2 text-ice-50 transition hover:bg-white/20 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Tablet & Phone Responsive Drawer */}
        {mobileOpen && (
          <div className="max-h-[82vh] overflow-y-auto border-t border-white/15 bg-ocean-950 px-[5vw] py-[2.5vh] shadow-2xl lg:hidden">
            <div className="flex flex-col space-y-2.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-1 py-1.5 text-sm font-medium text-ice-50 hover:text-glacier-200"
              >
                Home
              </Link>

              {/* Collections Dropdown (items list hidden until clicked) */}
              <div className="rounded-xl border border-white/15 bg-white/5">
                <button
                  type="button"
                  onClick={() => setMobileCollectionsOpen((prev) => !prev)}
                  aria-expanded={mobileCollectionsOpen}
                  className="flex w-full touch-manipulation items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-ice-50 transition hover:text-glacier-200"
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`h-4 w-4 text-glacier-200 transition-transform ${
                      mobileCollectionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileCollectionsOpen && (
                  <div className="space-y-2 border-t border-white/15 px-3 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href="/collections"
                        onClick={() => {
                          setMobileCollectionsOpen(false);
                          setMobileOpen(false);
                        }}
                        className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
                      >
                        All Collections
                      </Link>
                      <Link
                        href="/shop"
                        onClick={() => {
                          setMobileCollectionsOpen(false);
                          setMobileOpen(false);
                        }}
                        className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-glacier-200 hover:bg-white/20"
                      >
                        Explore All Products &amp; Services
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {(categoriesList || CATEGORIES).map((cat) => (
                        <Link
                          key={cat.id}
                          href={
                            cat.parentId
                              ? `/shop?category=${cat.parentId}&sub=${cat.id}`
                              : `/shop?category=${cat.targetCategory || cat.id}`
                          }
                          onClick={() => {
                            setMobileCollectionsOpen(false);
                            setMobileOpen(false);
                          }}
                          className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-ice-100 hover:border-white/35"
                        >
                          {cat.shortName || cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-white/15 pt-3 sm:flex sm:flex-wrap sm:gap-5">
                {navLinks
                  .filter((link) => link.href !== "/" && link.href !== "/collections")
                  .map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-sm font-medium text-ice-100 hover:text-glacier-200"
                    >
                      {link.label}
                    </Link>
                  ))}
              </div>
              {isLoggedIn ? (
                <div className="space-y-2 border-t border-white/15 pt-3">
                  <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-glacier-200">
                        {isAdmin ? "Signed in as Admin" : "Signed in as Customer"}
                      </p>
                      <p className="text-xs font-medium text-ice-50">
                        {currentUser?.name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        setMobileOpen(false);
                        await logoutUser();
                        if (pathname?.startsWith("/owner")) {
                          router.replace("/sign-in");
                        }
                      }}
                      className="inline-flex touch-manipulation items-center gap-1 rounded-lg border border-red-300/40 bg-red-950/50 px-3 py-1.5 text-xs font-semibold text-red-200"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                  {isAdmin && (
                    <Link
                      href="/owner"
                      onClick={() => setMobileOpen(false)}
                      className="flex w-full touch-manipulation items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-semibold text-ocean-950"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Owner Admin Studio</span>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="border-t border-white/15 pt-3">
                  <Link
                    href="/sign-in"
                    onClick={() => {
                      if (pathname === "/sign-in") {
                        setMobileOpen(false);
                      }
                    }}
                    className="flex w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-center text-xs font-semibold text-ocean-950 shadow-sm transition hover:bg-ice-100"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Sign In</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Frosted Search Modal */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-ocean-950/75 px-[4vw] pt-[10vh] backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] w-[92vw] max-w-[44rem] overflow-y-auto rounded-3xl border border-white/20 bg-ocean-950 p-5 text-ice-50 shadow-[0_24px_55px_-14px_rgba(8,19,24,0.9)] sm:p-6"
          >
            <div className="flex items-center justify-between">
              <p className="font-serif text-xl text-ice-50">
                Search Ravi Enterprises Catalog
              </p>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1.5 text-ice-200 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-glacier-200/70" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search glass, Century plywood, Virgo laminate, Hettich, louvers, handles..."
                  className="w-full rounded-xl border border-white/25 bg-white/10 py-2.5 pl-10 pr-9 text-sm text-ice-50 placeholder:text-ice-200/55 focus:border-white/60 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search text"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-glacier-200/80 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ocean-950 transition hover:bg-ice-100"
              >
                Search
              </button>
            </form>

            {/* Quick Search Suggestions when empty */}
            {!trimmedQuery && (
              <div className="mt-4 border-t border-white/15 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-glacier-200">
                  Popular Searches
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {QUICK_SEARCH_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setQuery(tag)}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-ice-100 transition hover:border-white/50 hover:bg-white/20"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Categories & Directory */}
            {trimmedQuery && (matchingCategories.length > 0 || matchingDirectory.length > 0) && (
              <div className="mt-4 space-y-2 border-t border-white/15 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-glacier-200">
                  Matching Categories &amp; Services
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {matchingCategories.map((cat) => (
                    <Link
                      key={`cat-${cat.id}`}
                      href={
                        cat.parentId
                          ? `/shop?category=${cat.parentId}&sub=${cat.id}`
                          : `/shop?category=${cat.targetCategory || cat.id}`
                      }
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs transition hover:bg-white/20"
                    >
                      <span className="truncate font-semibold text-white">
                        {cat.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                    </Link>
                  ))}
                  {matchingDirectory.map((entry) => (
                    <Link
                      key={`dir-${entry.number}`}
                      href={`/shop?category=${entry.category}&q=${encodeURIComponent(entry.name)}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs transition hover:bg-white/15"
                    >
                      <span className="truncate text-ice-100">
                        {entry.number}. {entry.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-glacier-200" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Products */}
            {trimmedQuery && searchResults.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-white/15 pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-glacier-200">
                    Matching Products ({searchResults.length})
                  </p>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-xs font-semibold text-glacier-200 underline underline-offset-4 hover:text-white"
                  >
                    See all in Catalog →
                  </button>
                </div>
                {searchResults.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition hover:bg-white/10"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-10 w-10 shrink-0 rounded-lg border border-white/20 object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ice-50">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-glacier-200/80">
                          {item.categoryLabel} • {item.fabric}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-glacier-200">
                      View →
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {/* No Match State */}
            {trimmedQuery && totalMatches === 0 && (
              <div className="mt-4 rounded-2xl border border-white/15 bg-white/5 p-5 text-center">
                <p className="font-serif text-lg text-white">
                  No matching items for &ldquo;{trimmedQuery}&rdquo;
                </p>
                <p className="mt-1 text-xs text-ice-200/75">
                  Try searching for glass, plywood, laminate, louvers, handles,
                  mortise lock, railing, doors, or chimney.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setSearchOpen(false)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-ocean-950 hover:bg-ice-100"
                >
                  <span>Browse All Products</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
