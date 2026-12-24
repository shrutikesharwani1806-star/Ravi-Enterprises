"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Camera, Crop, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ImageCropEditor from "@/components/owner/ImageCropEditor";
import { CATEGORIES, STORE_INFO } from "@/data/catalog";
import { matchesDressSearch } from "@/lib/searchHelpers";
import { useStore } from "@/context/StoreContext";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

export default function ShopClient() {
  const { dresses, categoriesList, isAdmin, addCustomDress, addCustomCategory } =
    useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const liveCategories = categoriesList && categoriesList.length > 0 ? categoriesList : CATEGORIES;
  const topCategories = useMemo(
    () => liveCategories.filter((c) => !c.parentId),
    [liveCategories]
  );

  const initialCategory = searchParams.get("category") || "all";
  const initialSubcategory = searchParams.get("sub") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(initialSubcategory);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("featured");

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadCatId, setUploadCatId] = useState(
    initialCategory !== "all" ? initialCategory : CATEGORIES[0].id
  );
  const [uploadSubId, setUploadSubId] = useState("");
  const [uploadImage, setUploadImage] = useState("");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadFabric, setUploadFabric] = useState("");
  const [uploadOccasion, setUploadOccasion] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [cropSrc, setCropSrc] = useState("");

  // Admin Create Category / Subcategory Modal state
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCatMode, setNewCatMode] = useState("category");
  const [newCatName, setNewCatName] = useState("");
  const [newCatSubLabel, setNewCatSubLabel] = useState("");
  const [newCatParentId, setNewCatParentId] = useState(CATEGORIES[0].id);
  const [newCatImage, setNewCatImage] = useState("");
  const [catCropSrc, setCatCropSrc] = useState("");

  useEffect(() => {
    const cat = searchParams.get("category") || "all";
    const sub = searchParams.get("sub") || "all";
    setSelectedCategory(cat);
    setSelectedSubcategory(sub);
    setSearchTerm(searchParams.get("q") || "");
    if (cat !== "all") {
      setUploadCatId(cat);
    }
    if (sub !== "all") {
      setUploadSubId(sub);
    }
  }, [searchParams]);

  const activeSubcategories = useMemo(() => {
    if (selectedCategory === "all") return [];
    return liveCategories.filter((c) => c.parentId === selectedCategory);
  }, [liveCategories, selectedCategory]);

  const uploadSubcategories = useMemo(() => {
    return liveCategories.filter((c) => c.parentId === uploadCatId);
  }, [liveCategories, uploadCatId]);

  const handleOpenCategoryUpload = () => {
    const nextCat =
      selectedCategory !== "all" ? selectedCategory : topCategories[0]?.id || CATEGORIES[0].id;
    setUploadCatId(nextCat);
    setUploadSubId(selectedSubcategory !== "all" ? selectedSubcategory : "");
    setShowUploadModal(true);
  };

  const handleQuickFilePick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const rawUrl = await readFileAsDataUrl(file);
      setCropSrc(rawUrl);
    } catch {
      // ignore
    }
    e.target.value = "";
  };

  const handleQuickUploadSubmit = (e) => {
    e.preventDefault();
    if (!isAdmin || !uploadImage) return;
    const catObj =
      liveCategories.find((c) => c.id === uploadCatId) || CATEGORIES[0];
    const subObj = uploadSubId
      ? liveCategories.find((c) => c.id === uploadSubId)
      : null;
    const ok = addCustomDress({
      name: uploadTitle.trim() || `${subObj ? subObj.name : catObj.name} Item`,
      category: catObj.id,
      categoryLabel: catObj.name,
      subcategory: subObj?.id || "",
      subcategoryLabel: subObj?.name || "",
      collectionId: "",
      fabric: uploadFabric.trim() || subObj?.countLabel || catObj.countLabel,
      work: `${STORE_INFO.name} Showroom`,
      occasion: uploadOccasion.trim() || subObj?.name || catObj.name,
      color: "Showroom Finish",
      description:
        uploadDesc.trim() ||
        `Available at ${STORE_INFO.name} (${STORE_INFO.showroomAlias}), Near NDC College, Hardi Road, Ward No-3, Burhar.`,
      bestseller: true,
      motif: catObj.motif || "glass",
      image: uploadImage,
    });
    if (ok) {
      setUploadImage("");
      setUploadTitle("");
      setUploadFabric("");
      setUploadOccasion("");
      setUploadDesc("");
      setShowUploadModal(false);
    }
  };

  const handleCreateCategorySubmit = (e) => {
    e.preventDefault();
    if (!isAdmin || !newCatName.trim() || !newCatImage) return;
    const parentObj = topCategories.find((c) => c.id === newCatParentId);
    const created = addCustomCategory({
      mode: newCatMode,
      name: newCatName.trim(),
      countLabel:
        newCatSubLabel.trim() ||
        (newCatMode === "subcategory"
          ? parentObj?.shortName || "Subcategory"
          : "Showroom Category"),
      parentId: newCatMode === "subcategory" ? newCatParentId : "",
      parentLabel:
        newCatMode === "subcategory"
          ? parentObj?.shortName || parentObj?.name || ""
          : "",
      image: newCatImage,
    });
    if (created) {
      setNewCatName("");
      setNewCatSubLabel("");
      setNewCatImage("");
      setShowCatModal(false);
      if (newCatMode === "subcategory") {
        setSelectedCategory(newCatParentId);
        setSelectedSubcategory(created.id);
        router.replace(`/shop?category=${newCatParentId}&sub=${created.id}`, {
          scroll: false,
        });
      } else {
        setSelectedCategory(created.id);
        setSelectedSubcategory("all");
        router.replace(`/shop?category=${created.id}`, { scroll: false });
      }
    }
  };

  const handleSearchChange = (val) => {
    setSearchTerm(val);
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (selectedSubcategory !== "all") params.set("sub", selectedSubcategory);
    if (val.trim()) params.set("q", val.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSelectedSubcategory("all");
    const params = new URLSearchParams();
    if (catId !== "all") params.set("category", catId);
    if (searchTerm.trim()) params.set("q", searchTerm.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const handleSubcategoryChange = (subId) => {
    setSelectedSubcategory(subId);
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (subId !== "all") params.set("sub", subId);
    if (searchTerm.trim()) params.set("q", searchTerm.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    let list = [...dresses];

    if (selectedCategory !== "all") {
      const childIds = new Set(
        liveCategories
          .filter((c) => c.parentId === selectedCategory)
          .map((c) => c.id)
      );
      list = list.filter(
        (p) =>
          p.category === selectedCategory ||
          childIds.has(p.category) ||
          childIds.has(p.subcategory)
      );
    }

    if (selectedSubcategory !== "all") {
      list = list.filter(
        (p) =>
          p.subcategory === selectedSubcategory ||
          p.category === selectedSubcategory
      );
    }

    if (searchTerm.trim()) {
      list = list.filter((p) => matchesDressSearch(p, searchTerm));
    }

    if (sortBy === "bestseller") {
      list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    } else if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [
    dresses,
    liveCategories,
    selectedCategory,
    selectedSubcategory,
    searchTerm,
    sortBy,
  ]);

  const activeCategoryObj = liveCategories.find((c) => c.id === selectedCategory);
  const activeSubcategoryObj = liveCategories.find(
    (c) => c.id === selectedSubcategory
  );

  return (
    <div className="glass-mist-band min-h-[82vh] text-ocean-950">
      {/* Page Hero Banner */}
      <section className="glass-ocean-band border-b border-white/15 py-[5.5vh] text-ice-50 sm:py-[7vh]">
        <div className="royal-container">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-glacier-200">
            Ravi Enterprises • New Kaanch Ghar Showcase
          </p>
          <h1 className="fluid-section-title mt-2 font-serif font-normal text-white">
            {activeSubcategoryObj
              ? `${activeCategoryObj?.shortName || ""} — ${activeSubcategoryObj.name}`
              : activeCategoryObj
              ? activeCategoryObj.name
              : "All Products & Services"}
          </h1>
          <p className="fluid-subtitle mt-3 max-w-2xl text-ice-100/85">
            {activeCategoryObj
              ? activeCategoryObj.description
              : "Explore all 18+ product & service lines — architectural glass, Century & Greenply plywood, Fine Touch/Fenoval/Virgo/Advance laminates, Charcoal Louvers, modular kitchens, handles, mortise locks, railings, doors, and chimneys."}
          </p>
        </div>
      </section>

      {/* Filter & Showcase Grid */}
      <section className="royal-container py-[5vh]">
        {/* Category Pills */}
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => handleCategoryChange("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === "all"
                ? "bg-ocean-950 text-white shadow-glass-light"
                : "border border-ocean-900/20 bg-white/65 text-ocean-950 backdrop-blur-md hover:border-ocean-800"
            }`}
          >
            All Products ({dresses.length})
          </button>
          {topCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              suppressHydrationWarning
              onClick={() => handleCategoryChange(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === cat.id
                  ? "bg-ocean-950 text-white shadow-glass-light"
                  : "border border-ocean-900/20 bg-white/65 text-ocean-950 backdrop-blur-md hover:border-ocean-800"
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Subcategory Pills (shown when active category has subcategories) */}
        {activeSubcategories.length > 0 && (
          <div className="no-scrollbar mt-2.5 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-ocean-800">
              Subcategories:
            </span>
            <button
              type="button"
              onClick={() => handleSubcategoryChange("all")}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                selectedSubcategory === "all"
                  ? "bg-ocean-800 text-white"
                  : "border border-ocean-900/20 bg-white/55 text-ocean-900 hover:border-ocean-800"
              }`}
            >
              All {activeCategoryObj?.shortName || ""}
            </button>
            {activeSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSubcategoryChange(sub.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                  selectedSubcategory === sub.id
                    ? "bg-ocean-800 text-white"
                    : "border border-ocean-900/20 bg-white/55 text-ocean-900 hover:border-ocean-800"
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        {/* Search & Sort Controls */}
        <div className="glass-surface-light mt-[3vh] flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              suppressHydrationWarning
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search Century, Virgo, Hettich, Sleek, Elica, Kutchina, Dorset, Glass..."
              className="w-full rounded-xl border border-ocean-900/20 bg-white/85 py-2 pl-9 pr-8 text-sm text-ocean-950 placeholder:text-ink-muted/65 focus:border-ocean-800 focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => handleSearchChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ocean-950"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-ink-muted">
              Showing <strong>{filteredProducts.length}</strong> items
            </span>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-ocean-900" />
              <select
                value={sortBy}
                suppressHydrationWarning
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-ocean-900/20 bg-white/85 px-3 py-2 text-xs font-medium text-ocean-950 focus:border-ocean-800 focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="bestseller">Sort: Top Selling</option>
                <option value="name-asc">Sort: Name (A - Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Admin Quick Upload Bar */}
        {isAdmin && (
          <div className="glass-surface-dark mt-4 flex flex-col justify-between gap-3 rounded-2xl p-4 text-ice-50 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-glacier-200">
                Admin Category Upload •{" "}
                {activeCategoryObj ? activeCategoryObj.name : "All Categories"}
              </p>
              <p className="mt-0.5 text-xs text-ice-100/80">
                {activeCategoryObj
                  ? `Upload ${activeCategoryObj.name} photos here, or click Update on any card below.`
                  : "Pick a category above or upload new product photos directly into any list."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setNewCatMode(selectedCategory !== "all" ? "subcategory" : "category");
                  if (selectedCategory !== "all") {
                    setNewCatParentId(selectedCategory);
                  }
                  setShowCatModal(true);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Plus className="h-4 w-4" />
                <span>Add Category / Subcategory</span>
              </button>
              <button
                type="button"
                onClick={handleOpenCategoryUpload}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ocean-950 transition hover:bg-ice-100"
              >
                <Plus className="h-4 w-4" />
                <span>
                  Upload to{" "}
                  {activeCategoryObj ? activeCategoryObj.shortName : "Category"}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-[4vh] grid grid-cols-1 gap-[3.5vw] sm:grid-cols-2 sm:gap-[2.2vw] lg:grid-cols-4 lg:gap-[1.5vw]">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} theme="light" />
            ))}
          </div>
        ) : (
          <div className="glass-surface-light mt-[6vh] rounded-3xl p-10 text-center sm:p-12">
            <p className="font-serif text-2xl text-ocean-950">
              No matching products found
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try clearing your search filter or exploring another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                router.replace("/shop", { scroll: false });
              }}
              className="mt-5 rounded-full bg-ocean-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-ocean-800"
            >
              Show All Products
            </button>
          </div>
        )}
      </section>

      {/* Admin Quick Upload Modal */}
      {isAdmin && showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/75 p-4 backdrop-blur-md">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/20 bg-ocean-950 p-6 text-ice-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-glacier-200">
                  Admin Upload Into List
                </p>
                <h3 className="font-serif text-xl text-white">
                  Add{" "}
                  {liveCategories.find((c) => c.id === uploadCatId)?.shortName ||
                    "Product"}{" "}
                  Photo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="rounded-full p-1.5 text-ice-200 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleQuickUploadSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Target Category
                </label>
                <select
                  value={uploadCatId}
                  onChange={(e) => {
                    setUploadCatId(e.target.value);
                    setUploadSubId("");
                  }}
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-ocean-900 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                >
                  {topCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {uploadSubcategories.length > 0 && (
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Subcategory (Optional)
                  </label>
                  <select
                    value={uploadSubId}
                    onChange={(e) => setUploadSubId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-ocean-900 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option value="">All in Category</option>
                    {uploadSubcategories.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Product Image *
                </label>
                {uploadImage && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-white/25 bg-ocean-950">
                    <img
                      src={uploadImage}
                      alt="Upload preview"
                      className="h-44 w-full object-cover object-center"
                    />
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-ocean-950 hover:bg-ice-100">
                    <Camera className="h-4 w-4" />
                    <span>
                      {uploadImage ? "Change Photo" : "Choose & Crop Photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleQuickFilePick}
                      className="hidden"
                    />
                  </label>
                  {uploadImage && (
                    <button
                      type="button"
                      onClick={() => setCropSrc(uploadImage)}
                      className="inline-flex items-center gap-1 rounded-xl border border-white/30 px-3 py-2 text-xs font-medium text-ice-100 hover:bg-white/15"
                    >
                      <Crop className="h-3.5 w-3.5" />
                      <span>Re-Crop</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Product Name (Optional)
                </label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder={`e.g. ${
                    liveCategories.find((c) => c.id === uploadCatId)?.shortName ||
                    "Product"
                  } Design`}
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Brand / Material (Optional)
                  </label>
                  <input
                    type="text"
                    value={uploadFabric}
                    onChange={(e) => setUploadFabric(e.target.value)}
                    placeholder="e.g. Century / Hettich"
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Application (Optional)
                  </label>
                  <input
                    type="text"
                    value={uploadOccasion}
                    onChange={(e) => setUploadOccasion(e.target.value)}
                    placeholder="Home / Kitchen / Office"
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Notes / Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  placeholder="Add specs, finish, or brand details..."
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!uploadImage}
                className="w-full rounded-xl bg-white py-2.5 text-sm font-semibold text-ocean-950 transition hover:bg-ice-100 disabled:opacity-50"
              >
                Publish to{" "}
                {liveCategories.find((c) => c.id === uploadCatId)?.shortName ||
                  "List"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Admin Add Category / Subcategory Modal */}
      {isAdmin && showCatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/75 p-4 backdrop-blur-md">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/20 bg-ocean-950 p-6 text-ice-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-glacier-200">
                  Admin Only • Categories &amp; Subcategories
                </p>
                <h3 className="font-serif text-xl text-white">
                  Create Category or Subcategory
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCatModal(false)}
                className="rounded-full p-1.5 text-ice-200 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCategorySubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/20 bg-white/10 p-1">
                {[
                  { id: "category", label: "New Category" },
                  { id: "subcategory", label: "New Subcategory" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setNewCatMode(opt.id)}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                      newCatMode === opt.id
                        ? "bg-white text-ocean-950"
                        : "text-ice-100 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {newCatMode === "subcategory" && (
                <div>
                  <label className="block text-xs font-medium text-glacier-200">
                    Parent Category *
                  </label>
                  <select
                    value={newCatParentId}
                    onChange={(e) => setNewCatParentId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/25 bg-ocean-900 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {topCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Category / Subcategory Image *
                </label>
                {newCatImage && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-white/25 bg-ocean-950">
                    <img
                      src={newCatImage}
                      alt="Category preview"
                      className="h-44 w-full object-cover object-center"
                    />
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-ocean-950 hover:bg-ice-100">
                    <Camera className="h-4 w-4" />
                    <span>
                      {newCatImage ? "Change Photo" : "Choose & Crop Photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (!file) return;
                        try {
                          setCatCropSrc(await readFileAsDataUrl(file));
                        } catch {
                          // ignore
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                  {newCatImage && (
                    <button
                      type="button"
                      onClick={() => setCatCropSrc(newCatImage)}
                      className="inline-flex items-center gap-1 rounded-xl border border-white/30 px-3 py-2 text-xs font-medium text-ice-100 hover:bg-white/15"
                    >
                      <Crop className="h-3.5 w-3.5" />
                      <span>Re-Crop</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Etched Mirrors / Acoustic Panels"
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-glacier-200">
                  Tagline / Short Label
                </label>
                <input
                  type="text"
                  value={newCatSubLabel}
                  onChange={(e) => setNewCatSubLabel(e.target.value)}
                  placeholder="e.g. Custom Sizes Ready"
                  className="mt-1.5 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!newCatName.trim() || !newCatImage}
                className="w-full rounded-xl bg-white py-2.5 text-sm font-semibold text-ocean-950 transition hover:bg-ice-100 disabled:opacity-50"
              >
                {newCatMode === "subcategory"
                  ? "Save New Subcategory"
                  : "Save New Category"}
              </button>
            </form>
          </div>
        </div>
      )}

      {catCropSrc && (
        <ImageCropEditor
          src={catCropSrc}
          initialAspect="3/4"
          title="Crop Category Photo"
          onCancel={() => setCatCropSrc("")}
          onApply={(cropped) => {
            setNewCatImage(cropped);
            setCatCropSrc("");
          }}
        />
      )}

      {cropSrc && (
        <ImageCropEditor
          src={cropSrc}
          initialAspect="3/4"
          title={`Crop ${
            liveCategories.find((c) => c.id === uploadCatId)?.shortName || "Product"
          } Photo`}
          onCancel={() => setCropSrc("")}
          onApply={(cropped) => {
            setUploadImage(cropped);
            setCropSrc("");
          }}
        />
      )}
    </div>
  );
}
