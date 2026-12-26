"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Bell,
  Clock,
  Crop,
  Edit3,
  FolderPlus,
  ImagePlus,
  Layers,
  LogOut,
  Plus,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import ImageCropEditor from "@/components/owner/ImageCropEditor";
import ReviewsQrCard from "@/components/ReviewsQrCard";
import PasswordInput from "@/components/auth/PasswordInput";
import {
  CATEGORIES,
  HERITAGE_EDIT,
  STORE_INFO,
  STYLING_LOOKS,
  getSuggestedDescription,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function autoFitImageDataUrl(file) {
  return readFileAsDataUrl(file).then(
    (rawUrl) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 760;
          const scale = Math.min(1, maxW / (img.naturalWidth || 760));
          const w = Math.max(1, Math.round((img.naturalWidth || 760) * scale));
          const h = Math.max(1, Math.round((img.naturalHeight || 1000) * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.onerror = () => resolve(rawUrl);
        img.src = rawUrl;
      })
  );
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(ts) {
  const d = new Date(ts);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default function OwnerStudioPage() {
  const router = useRouter();
  const {
    dbConnected,
    dbError,
    retryDatabaseConnection,
    showToast,
    users,
    userCount,
    currentUser,
    isLoggedIn,
    isAdmin,
    ownerSession,
    isOwnerLoggedIn,
    registerUser,
    loginUser,
    logoutOwner,
    dresses,
    categoriesList,
    collections,
    railCards,
    addCustomCategory,
    removeCustomCategory,
    addRailCard,
    updateRailCard,
    removeRailCard,
    resetRailCards,
    uploads,
    slotTextOverrides,
    hiddenDressIds,
    customCollections,
    uploadSlotImage,
    deleteImageSlot,
    removeSlotImage,
    updateSlotText,
    editDressCard,
    removeDressCard,
    restoreHiddenDresses,
    addCustomDress,
    removeCustomDress,
    addCustomCollection,
    editCollection,
    removeCustomCollection,
    uploadedRecords,
    expiringSoonItems,
    expiredLog,
    cloudinaryConfigured,
    storeLoaded,
    clearExpiredLog,
    simulateImageAgeDays,
  } = useStore();

  // Auth form state
  const [authMode, setAuthMode] = useState("login");
  useEffect(() => {
    const total = typeof userCount === "number" ? userCount : users.length;
    setAuthMode(total === 0 ? "register" : "login");
  }, [userCount, users.length]);

  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authAlreadyExists, setAuthAlreadyExists] = useState(false);
  const [authError, setAuthError] = useState("");
  const [nowMs, setNowMs] = useState(0);
  useEffect(() => {
    setNowMs(Date.now());
  }, []);

  // Dashboard tabs & URL ?tab= sync
  const [activeTab, setActiveTab] = useState("category-lists");
  const [activeUploadCat, setActiveUploadCat] = useState(CATEGORIES[0].id);
  const [activeUploadSub, setActiveUploadSub] = useState("");
  const [catUploadImage, setCatUploadImage] = useState("");
  const [catUploadTitle, setCatUploadTitle] = useState("");
  const [catUploadFabric, setCatUploadFabric] = useState("");
  const [catUploadOccasion, setCatUploadOccasion] = useState("");
  const [catUploadDesc, setCatUploadDesc] = useState("");
  const [uploadNotice, setUploadNotice] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const tabParam = new URLSearchParams(window.location.search).get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, []);

  // Live Website Info & Proprietors Copy editor state (synced via slotTextOverrides)
  const [siteInfoForm, setSiteInfoForm] = useState(null);
  const heroCopySaved = slotTextOverrides?.["site-hero-copy"] || {};
  const ownerCopySaved = slotTextOverrides?.["site-owner-copy"] || {};
  const currentSiteInfo = siteInfoForm || {
    eyebrow: heroCopySaved.eyebrow || "New Kaanch Ghar • Burhar Since 1990",
    title: heroCopySaved.title || "Glass, Plywood & Interior Materials Shop in Burhar",
    italicTitle: heroCopySaved.italicTitle || "– Ravi Enterprises",
    subtitle:
      heroCopySaved.subtitle ||
      "Burhar's trusted interior showroom — curating precision glass work, Century & Greenply plywood, designer laminates, hardware, and Sleek & Hettich modular kitchens.",
    address: heroCopySaved.address || "Near NDC College, Hardi Road, Ward No-3",
    hours: heroCopySaved.hours || "10 AM – 8:30 PM (Fri Closed)",
    phone: heroCopySaved.phone || STORE_INFO.phoneDisplay,
    addressFull: heroCopySaved.addressFull || STORE_INFO.address,
    email: ownerCopySaved.email || STORE_INFO.email,
    quote: ownerCopySaved.quote || STORE_INFO.owner.quote,
    rockyMobile:
      ownerCopySaved.rockyMobile || STORE_INFO.owner.profiles?.[0]?.mobile || "9424984983",
    rockySummary:
      ownerCopySaved.rockySummary || STORE_INFO.owner.profiles?.[0]?.summary || "",
    raviMobile:
      ownerCopySaved.raviMobile || STORE_INFO.owner.profiles?.[1]?.mobile || "8251000026",
    raviSummary:
      ownerCopySaved.raviSummary || STORE_INFO.owner.profiles?.[1]?.summary || "",
    togetherSummary:
      ownerCopySaved.togetherSummary || STORE_INFO.owner.togetherSummary || "",
  };

  const handleSaveSiteInfo = (e) => {
    e.preventDefault();
    updateSlotText("site-hero-copy", {
      eyebrow: currentSiteInfo.eyebrow,
      title: currentSiteInfo.title,
      italicTitle: currentSiteInfo.italicTitle,
      subtitle: currentSiteInfo.subtitle,
      address: currentSiteInfo.address,
      addressFull: currentSiteInfo.addressFull,
      hours: currentSiteInfo.hours,
      phone: currentSiteInfo.phone,
    });
    updateSlotText("site-owner-copy", {
      email: currentSiteInfo.email,
      quote: currentSiteInfo.quote,
      rockyMobile: currentSiteInfo.rockyMobile,
      rockySummary: currentSiteInfo.rockySummary,
      raviMobile: currentSiteInfo.raviMobile,
      raviSummary: currentSiteInfo.raviSummary,
      togetherSummary: currentSiteInfo.togetherSummary,
    });
    showToast("Saved website & leadership information to MongoDB!");
  };

  // Shared Interactive Crop Modal state
  const [cropSession, setCropSession] = useState(null); // { src, aspect, title, onDone }

  // TAB 1: 3D Rail Card Add / Edit state
  const [editingRailId, setEditingRailId] = useState(null);
  const [railTitle, setRailTitle] = useState("");
  const [railSubtitle, setRailSubtitle] = useState("");
  const [railBadge, setRailBadge] = useState("");
  const [railCategory, setRailCategory] = useState(CATEGORIES[0].id);
  const [railImage, setRailImage] = useState("");
  const [slotTextDrafts, setSlotTextDrafts] = useState({});

  // TAB 2: Add Dress form state
  const [dressName, setDressName] = useState("");
  const [dressCategory, setDressCategory] = useState(CATEGORIES[0].id);
  const [dressSubcategory, setDressSubcategory] = useState("");
  const [dressCollection, setDressCollection] = useState("");
  const [dressFabric, setDressFabric] = useState("");
  const [dressWork, setDressWork] = useState("");
  const [dressOccasion, setDressOccasion] = useState("");
  const [dressColor, setDressColor] = useState("");
  const [dressDescription, setDressDescription] = useState("");
  const [dressBestseller, setDressBestseller] = useState(true);
  const [dressImage, setDressImage] = useState("");

  // TAB 3: Edit Any Existing Dress Card modal state
  const [editingDress, setEditingDress] = useState(null);

  // TAB: Category Cards Section state (static <= 8, repeating flow > 8)
  const [catCardMode, setCatCardMode] = useState("category");
  const [catCardName, setCatCardName] = useState("");
  const [catCardSub, setCatCardSub] = useState("");
  const [catCardParentId, setCatCardParentId] = useState(CATEGORIES[0].id);
  const [catCardTarget, setCatCardTarget] = useState(CATEGORIES[0].id);
  const [catCardImage, setCatCardImage] = useState("");

  // TAB: Users & Roles management state
  const [adminUsersList, setAdminUsersList] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState("");

  // TAB 4: Add / Update Collection form state
  const [editingColId, setEditingColId] = useState(null);
  const [colTitle, setColTitle] = useState("");
  const [colEyebrow, setColEyebrow] = useState("");
  const [colDescription, setColDescription] = useState("");
  const [colCategory, setColCategory] = useState(CATEGORIES[0].id);
  const [colImage, setColImage] = useState("");

  const openCropperFromFile = async (file, aspect, title, onDone) => {
    if (!file) return;
    try {
      const rawUrl = await readFileAsDataUrl(file);
      setCropSession({ src: rawUrl, aspect, title, onDone });
    } catch {
      setAuthError("Could not read image file.");
    }
  };

  const openCropperFromSrc = (src, aspect, title, onDone) => {
    if (!src) return;
    setCropSession({ src, aspect, title, onDone });
  };

  const fetchAdminUsers = async () => {
    setUsersLoading(true);
    setUsersError("");
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setUsersError(data.error || "Could not load accounts.");
      } else {
        setAdminUsersList(data.users || []);
      }
    } catch (err) {
      setUsersError(err?.message || "Failed to load accounts.");
    } finally {
      setUsersLoading(false);
    }
  };

  const handleToggleUserRole = async (userId, nextRole) => {
    setUsersError("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: nextRole }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setUsersError(data.error || "Could not update role.");
        return;
      }
      setAdminUsersList((prev) =>
        prev.map((u) => (u.id === userId ? data.user : u))
      );
    } catch (err) {
      setUsersError(err?.message || "Failed to update role.");
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    setUsersError("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setUsersError(data.error || "Could not delete user.");
        return;
      }
      setAdminUsersList((prev) => prev.filter((u) => u.id !== userId));
      showToast(`Deleted user ${userName || ""} from MongoDB`);
    } catch (err) {
      setUsersError(err?.message || "Failed to delete user.");
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthAlreadyExists(false);
    if (authMode === "register") {
      const res = await registerUser({
        name: authName,
        email: authEmail,
        phone: authPhone,
        password: authPassword,
      });
      if (!res.ok) {
        setAuthAlreadyExists(Boolean(res.alreadyExists));
        setAuthError(res.error);
      }
    } else {
      const res = await loginUser({
        identifier: authEmail,
        password: authPassword,
      });
      if (!res.ok) setAuthError(res.error);
    }
  };

  // Rail form handlers
  const startEditingRail = (card) => {
    setEditingRailId(card.id);
    setRailTitle(card.title);
    setRailSubtitle(card.subtitle);
    setRailBadge(card.badge || "");
    setRailCategory(card.category || CATEGORIES[0].id);
    setRailImage(card.image);
  };

  const clearRailForm = () => {
    setEditingRailId(null);
    setRailTitle("");
    setRailSubtitle("");
    setRailBadge("");
    setRailCategory(CATEGORIES[0].id);
    setRailImage("");
  };

  const handleRailSubmit = (e) => {
    e.preventDefault();
    if (!railImage) {
      showToast("Please choose a photo for the 3D Rail first.");
      return;
    }
    const safeTitle = railTitle.trim() || "Showroom Highlight";
    if (editingRailId) {
      updateRailCard(editingRailId, {
        title: safeTitle,
        subtitle: railSubtitle.trim(),
        badge: railBadge.trim(),
        category: railCategory,
        image: railImage,
      });
    } else {
      addRailCard({
        title: safeTitle,
        subtitle: railSubtitle.trim(),
        badge: railBadge.trim(),
        category: railCategory,
        image: railImage,
      });
    }
    clearRailForm();
  };

  const handleBulkRailUpload = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) return;
    for (let idx = 0; idx < files.length; idx += 1) {
      const file = files[idx];
      const fitted = await autoFitImageDataUrl(file);
      const rawName = (file.name || "Showroom Look")
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]+/g, " ")
        .trim();
      addRailCard({
        title: railTitle.trim() || rawName || `Showroom Highlight ${idx + 1}`,
        subtitle: railSubtitle.trim() || "Ravi Enterprises",
        badge: railBadge.trim() || "New Arrival",
        category: railCategory,
        image: fitted,
      });
    }
  };

  const handleAddDressSubmit = (e) => {
    e.preventDefault();
    if (!dressImage) {
      showToast("Please choose & crop a product photo first.");
      return;
    }
    const liveCats = categoriesList && categoriesList.length > 0 ? categoriesList : CATEGORIES;
    const catObj = liveCats.find((c) => c.id === dressCategory);
    const subObj = dressSubcategory
      ? liveCats.find((c) => c.id === dressSubcategory)
      : null;
    const ok = addCustomDress({
      name: dressName.trim() || `${subObj ? subObj.name : catObj ? catObj.name : "Showroom"} Design`,
      category: dressCategory,
      categoryLabel: catObj ? catObj.name : CATEGORIES[0].name,
      subcategory: subObj?.id || "",
      subcategoryLabel: subObj?.name || "",
      collectionId: dressCollection,
      fabric: dressFabric,
      work: dressWork,
      occasion: dressOccasion,
      color: dressColor,
      description: dressDescription,
      bestseller: dressBestseller,
      motif: catObj?.motif || "bridal",
      image: dressImage,
    });
    if (ok) {
      setDressName("");
      setDressFabric("");
      setDressWork("");
      setDressOccasion("");
      setDressColor("");
      setDressDescription("");
      setDressImage("");
      setActiveTab("cards");
    }
  };

  const handleSaveDressEdit = (e) => {
    e.preventDefault();
    if (!editingDress) return;
    const liveCats =
      categoriesList && categoriesList.length > 0 ? categoriesList : CATEGORIES;
    const catObj = liveCats.find((c) => c.id === editingDress.category);
    const subObj = editingDress.subcategory
      ? liveCats.find((c) => c.id === editingDress.subcategory)
      : null;
    editDressCard(editingDress.id, {
      name: editingDress.name,
      category: editingDress.category,
      categoryLabel: catObj ? catObj.name : editingDress.categoryLabel,
      subcategory: subObj?.id || "",
      subcategoryLabel: subObj?.name || "",
      fabric: editingDress.fabric,
      occasion: editingDress.occasion,
      description: editingDress.description,
      image: editingDress.image,
    });
    setEditingDress(null);
  };

  const handleAddCategorySubmit = (e) => {
    e.preventDefault();
    if (!catCardImage) {
      showToast("Please choose a category card photo first.");
      return;
    }
    const topCats = (categoriesList || CATEGORIES).filter((c) => !c.parentId);
    const parentObj = topCats.find((c) => c.id === catCardParentId);
    const created = addCustomCategory({
      mode: catCardMode,
      name: catCardName.trim() || "New Category",
      countLabel:
        catCardSub.trim() ||
        (catCardMode === "subcategory"
          ? parentObj?.shortName || "Subcategory"
          : "Showroom Collection"),
      parentId: catCardMode === "subcategory" ? catCardParentId : "",
      parentLabel:
        catCardMode === "subcategory"
          ? parentObj?.shortName || parentObj?.name || ""
          : "",
      targetCategory: catCardMode === "card" ? catCardTarget : undefined,
      image: catCardImage,
    });
    if (created) {
      setCatCardName("");
      setCatCardSub("");
      setCatCardImage("");
    }
  };

  const handleInstantCategoryUpload = async (fileList, catObj) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) return;
    setUploadNotice("");
    for (let i = 0; i < files.length; i += 1) {
      try {
        const fitted = await autoFitImageDataUrl(files[i]);
        const baseName = files[i].name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
        const subObj = activeUploadSub
          ? (categoriesList || []).find((c) => c.id === activeUploadSub)
          : null;
        addCustomDress({
          name: catUploadTitle.trim() || baseName || `${subObj ? subObj.name : catObj.name} Design`,
          category: catObj.id,
          categoryLabel: catObj.name,
          subcategory: subObj?.id || "",
          subcategoryLabel: subObj?.name || "",
          collectionId: "",
          fabric: catUploadFabric.trim() || subObj?.countLabel || catObj.countLabel,
          work: "Ravi Enterprises Showroom",
          occasion: catUploadOccasion.trim() || subObj?.name || catObj.name,
          color: "Showroom Special",
          description:
            catUploadDesc.trim() ||
            getSuggestedDescription(
              catObj.id,
              catUploadTitle.trim() || baseName || `${subObj ? subObj.name : catObj.name} Design`,
              catUploadFabric.trim() || catObj.countLabel
            ),
          bestseller: true,
          motif: catObj.motif || "glass",
          image: fitted,
        });
      } catch {
        // skip unreadable file
      }
    }
  };

  const handleBulkCategoryUpload = async (fileList, catObj) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    setUploadNotice("");
    if (files.length === 1) {
      openCropperFromFile(
        files[0],
        "3/4",
        `Crop ${catObj.name} Photo`,
        (cropped) => {
          setCatUploadImage(cropped);
          setUploadNotice("");
        }
      );
      return;
    }
    await handleInstantCategoryUpload(files, catObj);
  };

  const handleCategoryItemUpload = (e) => {
    e.preventDefault();
    if (!catUploadImage) {
      const msg =
        "Please select a photo first using 'Upload Instantly' or 'Choose & Crop Photo'.";
      setUploadNotice(msg);
      showToast(msg);
      return;
    }
    setUploadNotice("");
    const liveCats =
      categoriesList && categoriesList.length > 0 ? categoriesList : CATEGORIES;
    const catObj = liveCats.find((c) => c.id === activeUploadCat) || liveCats[0];
    const subObj = activeUploadSub
      ? liveCats.find((c) => c.id === activeUploadSub)
      : null;
    const ok = addCustomDress({
      name: catUploadTitle.trim() || `${subObj ? subObj.name : catObj.name} Design`,
      category: catObj.id,
      categoryLabel: catObj.name,
      subcategory: subObj?.id || "",
      subcategoryLabel: subObj?.name || "",
      collectionId: "",
      fabric: catUploadFabric.trim() || subObj?.countLabel || catObj.countLabel,
      work: "Ravi Enterprises Showroom",
      occasion: catUploadOccasion.trim() || subObj?.name || catObj.name,
      color: "Showroom Special",
      description:
        catUploadDesc.trim() ||
        getSuggestedDescription(
          catObj.id,
          catUploadTitle.trim() || `${subObj ? subObj.name : catObj.name} Design`,
          catUploadFabric.trim() || catObj.countLabel
        ),
      bestseller: true,
      motif: catObj.motif || "glass",
      image: catUploadImage,
    });
    if (ok) {
      setCatUploadImage("");
      setCatUploadTitle("");
      setCatUploadFabric("");
      setCatUploadOccasion("");
      setCatUploadDesc("");
    }
  };

  const handleAddCollectionSubmit = (e) => {
    e.preventDefault();
    if (!colTitle.trim()) return;
    if (editingColId) {
      const ok = editCollection(editingColId, {
        title: colTitle.trim(),
        eyebrow: colEyebrow.trim() || "Showroom Collection",
        description: colDescription.trim(),
        categories: [colCategory],
        ...(colImage ? { image: colImage } : {}),
      });
      if (ok) {
        setEditingColId(null);
        setColTitle("");
        setColEyebrow("");
        setColDescription("");
        setColImage("");
      }
      return;
    }
    const ok = addCustomCollection({
      title: colTitle,
      eyebrow: colEyebrow,
      description: colDescription,
      categories: [colCategory],
      image: colImage,
    });
    if (ok) {
      setColTitle("");
      setColEyebrow("");
      setColDescription("");
      setColImage("");
    }
  };

  // --- NON-ADMIN LOGGED-IN USER VIEW ---
  if (isLoggedIn && !isAdmin) {
    return (
      <div className="min-h-[75vh] bg-gradient-to-b from-maroon-900 via-maroon-950 to-maroon-900 py-[10vh] text-ivory-50">
        <div className="royal-container flex justify-center">
          <div className="w-full max-w-md rounded-2xl border border-gold-400/30 bg-maroon-950/90 p-8 text-center shadow-royal">
            <ShieldCheck className="mx-auto h-10 w-10 text-gold-300" />
            <h1 className="mt-3 font-serif text-3xl text-ivory-50">
              Admin Access Only
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-ivory-200/80">
              You are signed in as <strong>{currentUser?.name}</strong> (user
              role). Only the Store Owner (Admin) can access the Owner Studio.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/sign-in?next=%2Fowner&admin=required"
                className="rounded-lg bg-gold-400 px-5 py-2.5 text-xs font-semibold text-maroon-950 hover:bg-gold-300"
              >
                Admin Login Page
              </Link>
              <Link
                href="/"
                className="rounded-lg border border-gold-400/35 px-4 py-2.5 text-xs font-medium text-ivory-100 hover:bg-maroon-800"
              >
                Explore Showroom
              </Link>
              <button
                type="button"
                onClick={logoutOwner}
                className="rounded-lg border border-gold-400/35 px-4 py-2.5 text-xs font-medium text-ivory-100 hover:bg-maroon-800"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- UNAUTHENTICATED VIEW ---
  if (!isOwnerLoggedIn) {
    return (
      <div className="min-h-[82vh] bg-gradient-to-b from-maroon-900 via-maroon-950 to-maroon-900 py-[8vh] text-ivory-50">
        <div className="royal-container flex justify-center">
          <div className="w-full max-w-md rounded-2xl border border-gold-400/30 bg-maroon-950/90 p-6 shadow-royal sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/50 bg-maroon-800 text-gold-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.26em] text-gold-300">
                Ravi Enterprises • New Kaanch Ghar
              </p>
              <h1 className="mt-1 font-serif text-3xl font-medium text-ivory-50">
                Owner Studio Access
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-ivory-200/75">
                Register or sign in with your Admin email or mobile number to
                manage photos, cards, and reviews.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 rounded-lg border border-gold-400/20 bg-maroon-900 p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setAuthError("");
                }}
                className={`rounded-md py-2 text-xs font-semibold transition ${
                  authMode === "login"
                    ? "bg-gold-400 text-maroon-950"
                    : "text-ivory-200 hover:text-gold-300"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setAuthError("");
                }}
                className={`rounded-md py-2 text-xs font-semibold transition ${
                  authMode === "register"
                    ? "bg-gold-400 text-maroon-950"
                    : "text-ivory-200 hover:text-gold-300"
                }`}
              >
                Register
              </button>
            </div>

            {authError && (
              <div
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs ${
                  authAlreadyExists
                    ? "border-amber-400/60 bg-amber-950/60 text-amber-100"
                    : "border-red-400/40 bg-red-950/60 text-red-200"
                }`}
              >
                <p>{authError}</p>
                {authAlreadyExists && (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthAlreadyExists(false);
                      setAuthError("");
                    }}
                    className="mt-2 rounded-md bg-gold-400 px-3 py-1 text-[11px] font-semibold text-maroon-950 hover:bg-gold-300"
                  >
                    Switch to Sign In →
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
              {authMode === "register" && (
                <div>
                  <label className="block text-xs font-medium text-gold-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g. Ravi / Rocky"
                    className="mt-1.5 w-full rounded-lg border border-gold-400/25 bg-maroon-900 px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gold-300">
                  {authMode === "register" ? "Email Address" : "Email or Mobile Number"}
                </label>
                <input
                  type={authMode === "register" ? "email" : "text"}
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  suppressHydrationWarning
                  placeholder={
                    authMode === "register"
                      ? "rvenjani143.rv@gmail.com"
                      : "Enter email or 10-digit mobile"
                  }
                  className="mt-1.5 w-full rounded-lg border border-gold-400/25 bg-maroon-900 px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                />
              </div>

              {authMode === "register" && (
                <div>
                  <label className="block text-xs font-medium text-gold-300">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={authPhone}
                    onChange={(e) => setAuthPhone(e.target.value)}
                    suppressHydrationWarning
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-lg border border-gold-400/25 bg-maroon-900 px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gold-300">
                  Password
                </label>
                <PasswordInput
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                />
              </div>

              <button
                type="submit"
                suppressHydrationWarning
                className="w-full rounded-lg bg-gold-400 py-3 text-sm font-semibold text-maroon-950 transition hover:bg-gold-300"
              >
                {authMode === "register" ? "Register as Admin" : "Sign In"}
              </button>
            </form>

            <div className="mt-6 border-t border-gold-400/15 pt-4 text-center">
              <Link
                href="/"
                className="text-xs text-ivory-200/70 hover:text-gold-300"
              >
                ← Return to Customer Showcase
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED OWNER DASHBOARD ---
  const coverAndSectionCards = [
    {
      id: "re-hero-cover",
      group: "Landing Cover",
      aspect: "16/9",
      editableText: false,
      label: "Landing Background Cover (Outside Showroom)",
      defaultTitle: "Ravi Enterprises • Best Glass Work & Interiors",
      defaultSubtitle: "New Kaanch Ghar, Near NDC College, Hardi Road",
      defaultSrc: "/opt/shop-outside.webp",
    },
    ...HERITAGE_EDIT.map((h) => ({
      id: h.id,
      group: "Section 2 Showcase Card",
      aspect: "3/4",
      editableText: true,
      label: `Showcase Card — ${h.title}`,
      defaultTitle: h.title,
      defaultSubtitle: h.subtitle,
      defaultSrc: h.image,
    })),
    ...STYLING_LOOKS.map((look) => ({
      id: look.id,
      group: "Interior Planning Card",
      aspect: "3/4",
      editableText: true,
      label: `Interior Card — ${look.title}`,
      defaultTitle: look.title,
      defaultSubtitle: look.subtitle,
      defaultSrc: look.image,
    })),
    ...collections.map((col) => ({
      id: col.id,
      group: "Collection Cover",
      aspect: "4/3",
      editableText: true,
      titleKey: "title",
      subtitleKey: "eyebrow",
      label: `Collection Cover — ${col.title}`,
      defaultTitle: col.title,
      defaultSubtitle: col.eyebrow || "",
      defaultSrc: col.image,
    })),
  ];

  const constantProtectedSlots = [
    {
      id: "re-owner-ravi",
      label: "Proprietor Portrait — Ravi",
      note: "Remains constant in About Leadership section (protected)",
      src: STORE_INFO.owner.image,
    },
    {
      id: "re-owner-rocky",
      label: "Proprietor Portrait — Rocky",
      note: "Remains constant in About Leadership section (protected)",
      src: STORE_INFO.owner.secondaryImage,
    },
    {
      id: "re-showroom-front",
      label: "New Kaanch Ghar Exterior View",
      note: "Constant showroom photo (protected from deletion & auto-expiry)",
      src: STORE_INFO.showroomImages.exteriorWindow,
    },
    {
      id: "re-showroom-interior-1",
      label: "Hardware & Handle Gallery",
      note: "Constant showroom interior photo (protected)",
      src: STORE_INFO.showroomImages.interiorOne,
    },
    {
      id: "re-showroom-interior-2",
      label: "Laminates & Counter Display",
      note: "Constant showroom interior photo (protected)",
      src: STORE_INFO.showroomImages.interiorTwo,
    },
  ];

  return (
    <div className="min-h-screen bg-ivory-100 text-ink-dark">
      {/* Owner Header Banner */}
      <section className="border-b border-gold-400/25 bg-maroon-900 py-[4.5vh] text-ivory-50">
        <div className="royal-container flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold-300">
              Owner Admin • Crop, Edit &amp; Manage Storefront
            </p>
            <h1 className="fluid-section-title mt-1 font-serif font-normal">
              Welcome, {ownerSession?.name}
            </h1>
            <p className="mt-1 text-xs text-ivory-200/75">
              Upload new cards, crop photos to reveal any side, edit card text,
              manage the 3D rotating rail, and monitor 3-month auto-expiry.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-maroon-950/75 px-3 py-1 text-[11px]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    dbConnected === true
                      ? "bg-emerald-400"
                      : dbConnected === false
                      ? "bg-amber-400"
                      : "bg-ivory-200/50"
                  }`}
                />
                <span className="text-ivory-100">
                  {dbConnected === true
                    ? "MongoDB Atlas Connected (Ravi Enterprises)"
                    : dbConnected === false
                    ? "MongoDB Atlas Offline — Whitelist Your IP in Atlas Network Access"
                    : "Connecting to MongoDB Atlas..."}
                </span>
              </p>
              {dbConnected === false && (
                <button
                  type="button"
                  onClick={retryDatabaseConnection}
                  className="inline-flex items-center gap-1 rounded-full border border-gold-400/45 bg-gold-400/15 px-3 py-1 text-[11px] font-semibold text-gold-300 hover:bg-gold-400/25"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Retry MongoDB</span>
                </button>
              )}
            </div>
            {dbConnected === false && dbError && (
              <p className="mt-1 text-[11px] text-amber-200/85">
                {dbError}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="rounded-md border border-gold-400/35 px-4 py-2 text-xs font-medium text-gold-300 hover:bg-maroon-800"
            >
              View Live Storefront
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logoutOwner();
                router.replace("/sign-in");
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-gold-400 px-4 py-2 text-xs font-semibold text-maroon-950 hover:bg-gold-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>

      <div className="royal-container py-[4vh]">
        {storeLoaded && dbConnected && !cloudinaryConfigured && (
          <div className="mb-6 rounded-2xl border border-amber-400/60 bg-amber-50 p-4 text-amber-950 shadow-card">
            <p className="text-sm font-semibold">
              Cloudinary Cloud Name Missing — Local Fallback Active
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-900">
              Your <code>CLOUDINARY_API_KEY</code> and <code>CLOUDINARY_API_SECRET</code>{" "}
              are set, but <code>CLOUDINARY_CLOUD_NAME</code> is empty in{" "}
              <code>.env.local</code> / <code>.env</code>. Add your Cloud Name from your
              Cloudinary Dashboard and restart the server so uploaded images go straight
              to Cloudinary and are deleted from <code>uploads/</code> automatically.
            </p>
          </div>
        )}

        {/* EXPIRING SOON WARNING NOTIFICATION */}
        {expiringSoonItems.length > 0 && (
          <div className="mb-6 rounded-2xl border-2 border-amber-500/70 bg-amber-50 p-5 text-amber-950 shadow-card">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <Bell className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-amber-950">
                    Action Required: Photos Expiring Soon — Upload New Collection
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-amber-900">
                    These images will be deleted automatically soon (3-month
                    limit). Upload a new collection or fresh photos:
                  </p>
                  <ul className="mt-2 space-y-1 text-xs font-medium">
                    {expiringSoonItems.map((item) => (
                      <li key={`${item.kind}-${item.id}`}>
                        • {item.label} —{" "}
                        <span className="font-bold text-red-700">
                          {item.daysLeft} day(s) left
                        </span>{" "}
                        (deletes on {formatDate(item.expiresAt)})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("collections")}
                className="shrink-0 rounded-lg bg-maroon-800 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-maroon-700"
              >
                + Upload New Collection
              </button>
            </div>
          </div>
        )}

        {/* AUTO-DELETED AFTER 3 MONTHS LOG */}
        {expiredLog.length > 0 && (
          <div className="mb-6 rounded-2xl border border-red-400/50 bg-red-50 p-4 text-red-950">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                <div>
                  <p className="text-sm font-semibold">
                    3-Month Auto-Cleanup Notice: Old Photos Deleted
                  </p>
                  <ul className="mt-1 space-y-0.5 text-xs">
                    {expiredLog.slice(0, 5).map((entry, idx) => (
                      <li key={`${entry.id}-${idx}`}>
                        • {entry.label} (auto-deleted on{" "}
                        {formatDate(entry.expiredAt)})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                onClick={clearExpiredLog}
                className="shrink-0 text-xs font-semibold underline hover:text-red-700"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Owner Quick Control Overview Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            {
              tab: "category-lists",
              title: "List & Upload Items",
              sub: `${dresses.length} items across categories`,
            },
            {
              tab: "categories",
              title: "Categories & Subcategories",
              sub: `${categoriesList.length} categories & brands`,
            },
            {
              tab: "cards",
              title: "Site Info, Covers & Edits",
              sub: "Update hero, owners & photos",
            },
            {
              tab: "rail",
              title: "Featured Showcase Cards",
              sub: `${railCards.length} featured cards`,
            },
            {
              tab: "collections",
              title: "Collections & Users",
              sub: `${collections.length} curated collections`,
            },
          ].map((tile) => (
            <button
              key={tile.tab}
              type="button"
              onClick={() => setActiveTab(tile.tab)}
              className={`rounded-2xl border p-3.5 text-left transition ${
                activeTab === tile.tab
                  ? "border-maroon-800 bg-maroon-800 text-ivory-50 shadow-card"
                  : "border-maroon-800/15 bg-ivory-50 text-maroon-950 hover:border-maroon-800/45"
              }`}
            >
              <p className="font-serif text-base font-semibold leading-snug">
                {tile.title}
              </p>
              <p
                className={`mt-1 text-[11px] ${
                  activeTab === tile.tab ? "text-ivory-100/85" : "text-ink-muted"
                }`}
              >
                {tile.sub}
              </p>
            </button>
          ))}
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-2 sm:flex-wrap">
          {[
            { id: "category-lists", label: `Upload Items (${dresses.length})`, icon: Upload },
            { id: "rail", label: `Showcase Cards (${railCards.length})`, icon: Layers },
            { id: "categories", label: `Categories & Subcategories (${categoriesList.length})`, icon: Plus },
            { id: "add-dress", label: "Add New Product Card", icon: ImagePlus },
            { id: "cards", label: `Site Info, Covers & Listed Items`, icon: Edit3 },
            { id: "collections", label: "Collections", icon: FolderPlus },
            {
              id: "manage",
              label: `Expiry Monitor (${uploadedRecords.length})`,
              icon: Clock,
            },
            { id: "reviews-qr", label: "Reviews QR Code", icon: QrCode },
            { id: "accounts", label: "Users & Roles", icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === "accounts") fetchAdminUsers();
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-maroon-800 text-ivory-50 shadow-card"
                    : "border border-maroon-800/20 bg-ivory-50 text-maroon-900 hover:border-maroon-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 0: UPLOAD ITEMS BY CATEGORY + LANDING COVER PHOTO */}
        {activeTab === "category-lists" && (() => {
          const liveTopCats = (categoriesList || CATEGORIES).filter((c) => !c.parentId);
          const activeCatObj =
            liveTopCats.find((c) => c.id === activeUploadCat) || liveTopCats[0] || CATEGORIES[0];
          const activeSubList = (categoriesList || []).filter(
            (c) => c.parentId === activeCatObj.id
          );
          const itemsInCat = dresses.filter((d) =>
            activeUploadSub
              ? d.subcategory === activeUploadSub || d.category === activeUploadSub
              : d.category === activeCatObj.id
          );
          const heroCoverSrc =
            uploads["re-hero-cover"]?.dataUrl || "/opt/shop-outside.webp";

          return (
            <div className="mt-6 space-y-6">
              {/* Landing Cover Photo (Outside Shop) */}
              <div className="flex flex-col gap-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={heroCoverSrc}
                    alt="Landing Cover Photo"
                    className="h-20 w-20 shrink-0 rounded-xl border border-maroon-800/20 object-cover"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                      Landing Page First Image (Cover)
                    </p>
                    <h2 className="font-serif text-xl font-medium text-maroon-900">
                      Outside Shop Cover Photo
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Update anytime to keep your homepage cover fresh with new shop or arrival photos.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer rounded-lg bg-maroon-800 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-maroon-700">
                    Upload &amp; Crop New Cover
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        openCropperFromFile(
                          e.target.files?.[0],
                          "16/9",
                          "Crop Landing Background Cover (Choose Top / Middle / Bottom)",
                          (cropped, focalCss, laptopFocalCss) => {
                            uploadSlotImage(
                              "re-hero-cover",
                              "Landing Background Cover (Outside Showroom)",
                              cropped
                            );
                            if (focalCss || laptopFocalCss) {
                              updateSlotText("re-hero-cover", {
                                ...(focalCss ? { focalPosition: focalCss } : {}),
                                ...(laptopFocalCss
                                  ? { laptopFocalPosition: laptopFocalCss }
                                  : {}),
                              });
                            }
                          }
                        );
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      openCropperFromSrc(
                        heroCoverSrc,
                        "16/9",
                        "Adjust Cover Photo Focus (Top / Middle / Bottom)",
                        (cropped, focalCss, laptopFocalCss) => {
                          uploadSlotImage(
                            "re-hero-cover",
                            "Landing Background Cover (Outside Showroom)",
                            cropped
                          );
                          if (focalCss || laptopFocalCss) {
                            updateSlotText("re-hero-cover", {
                              ...(focalCss ? { focalPosition: focalCss } : {}),
                              ...(laptopFocalCss
                                ? { laptopFocalPosition: laptopFocalCss }
                                : {}),
                            });
                          }
                        }
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-maroon-800/25 bg-white px-3.5 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                  >
                    <Crop className="h-3.5 w-3.5" />
                    <span>Crop / Adjust Current Cover</span>
                  </button>
                  {uploads["re-hero-cover"] && (
                    <button
                      type="button"
                      onClick={() => removeSlotImage("re-hero-cover")}
                      className="rounded-lg border border-maroon-800/25 bg-white px-3.5 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                    >
                      Reset to Shop Outside Photo
                    </button>
                  )}
                </div>
              </div>

              {/* Product Category Folders */}
              <div className="rounded-2xl border border-maroon-800/15 bg-ivory-50 p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                  Step 1 • Choose Category Folder to Upload &amp; Manage
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {liveTopCats.map((cat) => {
                    const count = dresses.filter((d) => d.category === cat.id).length;
                    const isSelected = activeUploadCat === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setActiveUploadCat(cat.id);
                          setActiveUploadSub("");
                        }}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                          isSelected
                            ? "bg-maroon-800 text-ivory-50 shadow-card"
                            : "border border-maroon-800/20 bg-white text-maroon-900 hover:border-maroon-800"
                        }`}
                      >
                        {cat.name} ({count})
                      </button>
                    );
                  })}
                </div>

                {activeSubList.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-maroon-800/10 pt-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                      Subcategory:
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveUploadSub("")}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        !activeUploadSub
                          ? "bg-maroon-900 text-white"
                          : "border border-maroon-800/20 bg-white text-maroon-900"
                      }`}
                    >
                      All {activeCatObj.shortName || activeCatObj.name}
                    </button>
                    {activeSubList.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setActiveUploadSub(sub.id)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          activeUploadSub === sub.id
                            ? "bg-maroon-900 text-white"
                            : "border border-maroon-800/20 bg-white text-maroon-900"
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Upload into Selected Category */}
                  <form
                    onSubmit={handleCategoryItemUpload}
                    className="space-y-4 rounded-2xl border border-maroon-800/15 bg-white p-5 lg:col-span-5"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                        Step 2 • Upload Into Folder
                      </p>
                      <h3 className="mt-0.5 font-serif text-2xl font-medium text-maroon-900">
                        Add {activeCatObj.name} Photo
                      </h3>
                      <p className="mt-1 text-xs text-ink-muted">
                        Photos uploaded here appear automatically whenever visitors click{" "}
                        <strong>{activeCatObj.name}</strong>.
                      </p>
                    </div>

                    {catUploadImage && (
                      <div className="overflow-hidden rounded-xl border border-maroon-800/20 bg-maroon-950">
                        <img
                          src={catUploadImage}
                          alt={`${activeCatObj.name} preview`}
                          className="h-48 w-full object-contain"
                        />
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <label className="flex-1 cursor-pointer rounded-lg bg-emerald-700 px-3.5 py-2.5 text-center text-xs font-semibold text-white hover:bg-emerald-600">
                        Upload {activeCatObj.name} Photo(s) Now
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            handleInstantCategoryUpload(e.target.files, activeCatObj);
                            e.target.value = "";
                          }}
                          className="hidden"
                        />
                      </label>
                      <label className="flex-1 cursor-pointer rounded-lg bg-maroon-800 px-3.5 py-2.5 text-center text-xs font-semibold text-ivory-50 hover:bg-maroon-700">
                        {catUploadImage
                          ? `Change & Crop Photo`
                          : `Choose & Crop 1 Photo`}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            handleBulkCategoryUpload(e.target.files, activeCatObj);
                            e.target.value = "";
                          }}
                          className="hidden"
                        />
                      </label>
                      {catUploadImage && (
                        <button
                          type="button"
                          onClick={() =>
                            openCropperFromSrc(
                              catUploadImage,
                              "3/4",
                              `Re-Crop ${activeCatObj.name} Photo`,
                              (cropped) => setCatUploadImage(cropped)
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-maroon-800/25 px-3 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                        >
                          <Crop className="h-3.5 w-3.5" />
                          <span>Crop</span>
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                        Item Title (Optional)
                      </label>
                      <input
                        type="text"
                        value={catUploadTitle}
                        onChange={(e) => setCatUploadTitle(e.target.value)}
                        placeholder={`e.g. ${activeCatObj.shortName} New Arrival`}
                        className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-ivory-50/50 px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                          Brands / Material (Optional)
                        </label>
                        <input
                          type="text"
                          value={catUploadFabric}
                          onChange={(e) => setCatUploadFabric(e.target.value)}
                          placeholder={activeCatObj.countLabel}
                          className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-ivory-50/50 px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                          Application / Finish (Optional)
                        </label>
                        <input
                          type="text"
                          value={catUploadOccasion}
                          onChange={(e) => setCatUploadOccasion(e.target.value)}
                          placeholder="Home / Kitchen / Office"
                          className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-ivory-50/50 px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                          Description / Note (Auto-suggested if blank)
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setCatUploadDesc(
                              getSuggestedDescription(
                                activeCatObj.id,
                                catUploadTitle,
                                catUploadFabric || activeCatObj.countLabel
                              )
                            )
                          }
                          className="text-[11px] font-semibold text-maroon-800 underline hover:text-gold-600"
                        >
                          Suggest Description
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={catUploadDesc}
                        onChange={(e) => setCatUploadDesc(e.target.value)}
                        placeholder={getSuggestedDescription(
                          activeCatObj.id,
                          catUploadTitle,
                          catUploadFabric || activeCatObj.countLabel
                        )}
                        className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-ivory-50/50 px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                      />
                    </div>

                    {uploadNotice && (
                      <div className="rounded-lg border border-amber-400/60 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                        {uploadNotice}
                      </div>
                    )}

                    {catUploadImage && (
                      <div className="rounded-lg border border-emerald-400/50 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900">
                        Photo cropped &amp; ready! Click below to publish to {activeCatObj.name}.
                      </div>
                    )}

                    <button
                      type="submit"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                        catUploadImage
                          ? "bg-maroon-800 text-ivory-50 hover:bg-maroon-700"
                          : "border border-maroon-800/30 bg-maroon-800/80 text-ivory-50 hover:bg-maroon-800"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                      <span>Upload to {activeCatObj.name} List</span>
                    </button>
                  </form>

                  {/* Current Items in Selected Category */}
                  <div className="rounded-2xl border border-maroon-800/15 bg-white p-5 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-maroon-900">
                          {activeCatObj.name} List ({itemsInCat.length})
                        </h3>
                        <p className="text-xs text-ink-muted">
                          Update photo, crop, edit text, or remove any item in {activeCatObj.name}.
                        </p>
                      </div>
                      <Link
                        href={`/shop?category=${activeCatObj.id}`}
                        className="text-xs font-semibold text-maroon-800 underline underline-offset-4 hover:text-gold-600"
                      >
                        View Live {activeCatObj.name} Page →
                      </Link>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {itemsInCat.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-3 rounded-xl border border-maroon-800/15 bg-ivory-50/60 p-3"
                        >
                          <img
                            src={item.image || "/shop interior.jpeg"}
                            alt={item.name}
                            className="h-24 w-20 shrink-0 rounded-lg object-cover object-bottom"
                          />
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <p className="truncate font-serif text-base font-medium text-maroon-900">
                                {item.name}
                              </p>
                              <p className="truncate text-[11px] text-ink-muted">
                                {item.fabric}
                              </p>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingDress({ ...item })}
                                className="inline-flex items-center gap-1 rounded bg-maroon-800 px-2.5 py-1 text-[10px] font-semibold text-ivory-50 hover:bg-maroon-700"
                              >
                                <Edit3 className="h-3 w-3" />
                                <span>Update Image / Text</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => removeDressCard(item.id)}
                                className="inline-flex items-center gap-1 rounded border border-red-300 px-2 py-1 text-[10px] font-semibold text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* TAB 1: 3D CIRCULAR IMAGE RAIL MANAGER (ADD, CROP, EDIT TEXT, REMOVE) */}
        {activeTab === "rail" && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleRailSubmit}
              className="space-y-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-medium text-maroon-900">
                  {editingRailId ? "Edit 3D Rail Card" : "Add Card to 3D Rail"}
                </h2>
                {editingRailId && (
                  <button
                    type="button"
                    onClick={clearRailForm}
                    className="text-xs font-semibold text-maroon-800 underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <p className="text-xs text-ink-muted">
                Upload a showroom or product photo, crop to highlight the exact
                detail you want, and customize the card title &amp; subtitle.
              </p>

              {/* Photo Upload + Crop Controls */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Rail Card Photo *
                </label>
                {railImage && (
                  <div className="relative overflow-hidden rounded-xl border border-maroon-800/20 bg-maroon-900">
                    <img
                      src={railImage}
                      alt="Rail preview"
                      className="h-48 w-full object-cover object-bottom"
                    />
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <label className="flex-1 cursor-pointer rounded-lg bg-maroon-800 px-3 py-2 text-center text-xs font-semibold text-ivory-50 hover:bg-maroon-700">
                    {railImage ? "Upload & Crop 1 Photo" : "Choose & Crop 1 Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        openCropperFromFile(
                          e.target.files?.[0],
                          "3/4",
                          "Crop 3D Rail Photo",
                          (cropped) => setRailImage(cropped)
                        );
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                  <label className="flex-1 cursor-pointer rounded-lg border border-gold-500/50 bg-gold-400/20 px-3 py-2 text-center text-xs font-semibold text-maroon-950 hover:bg-gold-400/35">
                    + Upload Photo(s) Now
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        handleBulkRailUpload(e.target.files);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                  {railImage && (
                    <button
                      type="button"
                      onClick={() =>
                        openCropperFromSrc(
                          railImage,
                          "3/4",
                          "Crop / Reveal Side of Photo",
                          (cropped) => setRailImage(cropped)
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-maroon-800/30 bg-white px-3 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                    >
                      <Crop className="h-3.5 w-3.5" />
                      <span>Crop Current</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Card Title *
                </label>
                <input
                  type="text"
                  required
                  value={railTitle}
                  onChange={(e) => setRailTitle(e.target.value)}
                  placeholder="e.g. Toughened Glass Partition"
                  className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Subtitle Text
                  </label>
                  <input
                    type="text"
                    value={railSubtitle}
                    onChange={(e) => setRailSubtitle(e.target.value)}
                    placeholder="e.g. 12mm Clear & Fluted Glass"
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Top Badge Label
                  </label>
                  <input
                    type="text"
                    value={railBadge}
                    onChange={(e) => setRailBadge(e.target.value)}
                    placeholder="e.g. Glass Work"
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Link to Category
                </label>
                <select
                  value={railCategory}
                  onChange={(e) => setRailCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-maroon-800 py-3 text-sm font-semibold text-ivory-50 hover:bg-maroon-700"
              >
                <Plus className="h-4 w-4" />
                <span>
                  {editingRailId ? "Save Rail Card Changes" : "Add to 3D Rail"}
                </span>
              </button>
            </form>

            {/* Current 3D Rail Cards List */}
            <div className="space-y-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-maroon-900">
                    Active 3D Rotating Rail Cards ({railCards.length})
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Plays sequentially from Slide 1 to Slide {railCards.length}{" "}
                    without repeating until every added photo finishes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetRailCards}
                  className="inline-flex items-center gap-1 rounded-md border border-maroon-800/20 bg-white px-3 py-1.5 text-xs font-medium text-maroon-900 hover:bg-ivory-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {railCards.map((card) => (
                  <div
                    key={card.id}
                    className="flex gap-3 rounded-xl border border-maroon-800/15 bg-white p-3"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-28 w-20 shrink-0 rounded-lg object-cover object-bottom"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-600">
                          {card.badge}
                        </span>
                        <h4 className="truncate font-serif text-base font-semibold text-maroon-900">
                          {card.title}
                        </h4>
                        <p className="truncate text-xs text-ink-muted">
                          {card.subtitle}
                        </p>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditingRail(card)}
                          className="inline-flex items-center gap-1 rounded-md bg-maroon-800 px-2.5 py-1 text-[11px] font-semibold text-ivory-50 hover:bg-maroon-700"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Edit / Crop</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeRailCard(card.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-300 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: CATEGORY CARDS SECTION (STATIC <= 8, REPEATING R->L FLOW > 8) */}
        {activeTab === "categories" && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddCategorySubmit}
              className="space-y-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-medium text-maroon-900">
                Add Category, Subcategory or Card
              </h2>
              <p className="text-xs leading-relaxed text-ink-muted">
                Currently <strong>{categoriesList.length}</strong> items. Add a
                top-level category, a nested subcategory, or a showcase card
                with its own cropped photo.
              </p>

              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-maroon-800/20 bg-white p-1">
                {[
                  { id: "category", label: "New Category" },
                  { id: "subcategory", label: "Subcategory" },
                  { id: "card", label: "Link Card" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCatCardMode(opt.id)}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                      catCardMode === opt.id
                        ? "bg-maroon-800 text-ivory-50"
                        : "text-maroon-900 hover:bg-ivory-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Category Photo *
                </label>
                {catCardImage && (
                  <div className="overflow-hidden rounded-xl border border-maroon-800/20 bg-maroon-900">
                    <img
                      src={catCardImage}
                      alt="Category preview"
                      className="h-44 w-full object-cover object-bottom"
                    />
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <label className="flex-1 cursor-pointer rounded-lg bg-maroon-800 px-3 py-2 text-center text-xs font-semibold text-ivory-50 hover:bg-maroon-700">
                    {catCardImage ? "Upload New Photo" : "Choose & Crop Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        openCropperFromFile(
                          e.target.files?.[0],
                          "3/4",
                          "Crop Category Card Photo",
                          (cropped) => setCatCardImage(cropped)
                        );
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                  {catCardImage && (
                    <button
                      type="button"
                      onClick={() =>
                        openCropperFromSrc(
                          catCardImage,
                          "3/4",
                          "Re-Crop Category Photo",
                          (cropped) => setCatCardImage(cropped)
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-maroon-800/30 bg-white px-3 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                    >
                      <Crop className="h-3.5 w-3.5" />
                      <span>Crop</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Card Title *
                </label>
                <input
                  type="text"
                  required
                  value={catCardName}
                  onChange={(e) => setCatCardName(e.target.value)}
                  placeholder="e.g. Fluted Charcoal Louvers"
                  className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Sub-Label (2–3 words)
                  </label>
                  <input
                    type="text"
                    value={catCardSub}
                    onChange={(e) => setCatCardSub(e.target.value)}
                    placeholder="e.g. Waterproof Interior"
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    {catCardMode === "subcategory" ? "Parent Category *" : "Opens Category"}
                  </label>
                  <select
                    value={catCardMode === "subcategory" ? catCardParentId : catCardTarget}
                    onChange={(e) =>
                      catCardMode === "subcategory"
                        ? setCatCardParentId(e.target.value)
                        : setCatCardTarget(e.target.value)
                    }
                    disabled={catCardMode === "category"}
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none disabled:opacity-60"
                  >
                    {(categoriesList || CATEGORIES)
                      .filter((c) => (catCardMode === "subcategory" ? !c.parentId : true))
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.parentLabel ? `${c.parentLabel} → ${c.name}` : c.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-maroon-800 py-2.5 text-sm font-semibold text-ivory-50 transition hover:bg-maroon-700"
              >
                + Add Card to Categories Section
              </button>
            </form>

            <div className="rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-maroon-900">
                    Category Section Cards ({categoriesList.length})
                  </h2>
                  <p className="text-xs text-ink-muted">
                    {categoriesList.length > 8
                      ? "Continuous Right-to-Left Repeating Flow ACTIVE (> 8 cards)"
                      : "Static Grid Mode ACTIVE (≤ 8 cards — add more than 8 to start continuous flow)"}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {categoriesList.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center gap-3 rounded-xl border border-maroon-800/15 bg-white p-3"
                  >
                    {cat.image ? (
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-16 w-14 shrink-0 rounded-lg object-cover object-bottom"
                      />
                    ) : (
                      <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-lg bg-ivory-200 text-[10px] text-ink-muted">
                        No Image
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-base font-semibold text-maroon-900">
                        {cat.name}
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {cat.countLabel}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <label className="cursor-pointer rounded bg-maroon-800 px-2 py-0.5 text-[10px] font-semibold text-ivory-50 hover:bg-maroon-700">
                          Replace &amp; Crop
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              openCropperFromFile(
                                e.target.files?.[0],
                                "3/4",
                                `Crop ${cat.name}`,
                                (cropped) =>
                                  uploadSlotImage(cat.slotId, cat.name, cropped)
                              );
                              e.target.value = "";
                            }}
                            className="hidden"
                          />
                        </label>
                        {cat.isCustom && (
                          <button
                            type="button"
                            onClick={() => removeCustomCategory(cat.id)}
                            className="inline-flex items-center gap-1 rounded border border-red-300 px-2 py-0.5 text-[10px] font-semibold text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ADD NEW DRESS CARD (WITH CROP EDITOR) */}
        {activeTab === "add-dress" && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddDressSubmit}
              className="space-y-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-7"
            >
              <h2 className="font-serif text-2xl font-medium text-maroon-900">
                Add New Product Card with Crop Editor
              </h2>
              <p className="text-xs text-ink-muted">
                Choose a photo, crop it to highlight the product detail, and add
                custom title &amp; specifications.
              </p>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Product Photo *
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <label className="flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-maroon-800/25 bg-white p-5 text-center transition hover:border-maroon-800">
                    <Upload className="h-6 w-6 text-maroon-800" />
                    <span className="mt-1.5 text-xs font-medium text-maroon-900">
                      Choose 1 photo to Crop, or select many to upload at once
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []).filter((f) =>
                          f.type.startsWith("image/")
                        );
                        e.target.value = "";
                        if (files.length === 1) {
                          openCropperFromFile(
                            files[0],
                            "3/4",
                            "Crop New Product Photo",
                            (cropped) => setDressImage(cropped)
                          );
                        } else if (files.length > 1) {
                          const liveCats =
                            categoriesList && categoriesList.length > 0
                              ? categoriesList
                              : CATEGORIES;
                          const catObj =
                            liveCats.find((c) => c.id === dressCategory) || liveCats[0];
                          const subObj = dressSubcategory
                            ? liveCats.find((c) => c.id === dressSubcategory)
                            : null;
                          for (const file of files) {
                            try {
                              const fitted = await autoFitImageDataUrl(file);
                              const fileTitle = file.name
                                .replace(/\.[^/.]+$/, "")
                                .replace(/[-_]+/g, " ");
                              addCustomDress({
                                name: dressName.trim() || fileTitle || (subObj ? subObj.name : catObj.name),
                                category: dressCategory,
                                categoryLabel: catObj.name,
                                subcategory: subObj?.id || "",
                                subcategoryLabel: subObj?.name || "",
                                collectionId: dressCollection,
                                fabric: dressFabric,
                                work: dressWork,
                                occasion: dressOccasion,
                                color: dressColor,
                                description: dressDescription,
                                bestseller: dressBestseller,
                                motif: catObj.motif || "glass",
                                image: fitted,
                              });
                            } catch {
                              // skip unreadable file
                            }
                          }
                          showToast(`Uploaded ${files.length} product photos!`);
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                  {dressImage && (
                    <button
                      type="button"
                      onClick={() =>
                        openCropperFromSrc(
                          dressImage,
                          "3/4",
                          "Re-Crop Product Photo",
                          (cropped) => setDressImage(cropped)
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-maroon-800/25 bg-white px-4 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                    >
                      <Crop className="h-4 w-4" />
                      <span>Adjust Crop</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Product Title{" "}
                    <span className="font-normal normal-case text-ink-muted">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={dressName}
                    onChange={(e) => setDressName(e.target.value)}
                    placeholder="e.g. Century BWP 710 Marine Plywood (auto if blank)"
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Product Category *
                  </label>
                  <select
                    value={dressCategory}
                    onChange={(e) => {
                      setDressCategory(e.target.value);
                      setDressSubcategory("");
                    }}
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                  >
                    {(categoriesList || CATEGORIES)
                      .filter((c) => !c.parentId)
                      .map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                  </select>
                  {(categoriesList || []).some((c) => c.parentId === dressCategory) && (
                    <select
                      value={dressSubcategory}
                      onChange={(e) => setDressSubcategory(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2 text-xs focus:border-maroon-800 focus:outline-none"
                    >
                      <option value="">Subcategory (Optional)</option>
                      {(categoriesList || [])
                        .filter((c) => c.parentId === dressCategory)
                        .map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            ↳ {sub.name}
                          </option>
                        ))}
                    </select>
                  )}
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-maroon-800/15 bg-white/75 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Optional Product Details (Leave blank to auto-fill defaults)
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                      Assign to Collection{" "}
                      <span className="font-normal normal-case text-ink-muted">(Optional)</span>
                    </label>
                    <select
                      value={dressCollection}
                      onChange={(e) => setDressCollection(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                    >
                      <option value="">Default Category Collection (Optional)</option>
                      {collections.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                      Application / Tag{" "}
                      <span className="font-normal normal-case text-ink-muted">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={dressOccasion}
                      onChange={(e) => setDressOccasion(e.target.value)}
                      placeholder="e.g. Home & Commercial Interior"
                      className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                      Brands / Material{" "}
                      <span className="font-normal normal-case text-ink-muted">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={dressFabric}
                      onChange={(e) => setDressFabric(e.target.value)}
                      placeholder="Century / Hettich / Virgo"
                      className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                      Finish / Spec Detail{" "}
                      <span className="font-normal normal-case text-ink-muted">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={dressWork}
                      onChange={(e) => setDressWork(e.target.value)}
                      placeholder="PVD Rose Gold / 12mm Toughened"
                      className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                      Shade / Finish{" "}
                      <span className="font-normal normal-case text-ink-muted">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={dressColor}
                      onChange={(e) => setDressColor(e.target.value)}
                      placeholder="Walnut / Matte Black / Clear"
                      className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                      Description{" "}
                      <span className="font-normal normal-case text-ink-muted">
                        (Optional — Auto-suggested if blank)
                      </span>
                    </label>
                  <button
                    type="button"
                    onClick={() =>
                      setDressDescription(
                        getSuggestedDescription(
                          dressCategory,
                          dressName,
                          dressFabric
                        )
                      )
                    }
                    className="text-[11px] font-semibold text-maroon-800 underline hover:text-gold-600"
                  >
                    Suggest Description
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={dressDescription}
                  onChange={(e) => setDressDescription(e.target.value)}
                  placeholder={getSuggestedDescription(
                    dressCategory,
                    dressName,
                    dressFabric
                  )}
                  className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-maroon-900">
                <input
                  type="checkbox"
                  checked={dressBestseller}
                  onChange={(e) => setDressBestseller(e.target.checked)}
                  className="h-4 w-4 accent-maroon-800"
                />
                <span>Show in Featured Top Sellers section</span>
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-maroon-800 py-3 text-sm font-semibold text-ivory-50 transition hover:bg-maroon-700"
              >
                <Plus className="h-4 w-4" />
                <span>Publish New Product Card</span>
              </button>
            </form>

            {/* Live Preview */}
            <div className="rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                Live Card Preview
              </p>
              <div className="mt-4 overflow-hidden rounded-xl border border-maroon-800/20 bg-maroon-900 text-ivory-50">
                <div className="flex h-[38vh] min-h-[240px] items-center justify-center bg-maroon-950">
                  {dressImage ? (
                    <img
                      src={dressImage}
                      alt="Dress preview"
                      className="h-full w-full bg-maroon-950 object-contain"
                    />
                  ) : (
                    <div className="px-6 text-center text-xs text-ivory-200/60">
                      <Layers className="mx-auto mb-2 h-6 w-6 text-gold-400" />
                      Upload &amp; crop a photo to preview the card
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-xl">
                    {dressName || "Your New Product Card Title"}
                  </h3>
                  <p className="mt-1 text-xs text-ivory-200/70">
                    {dressFabric || "Brand & Material Subtitle"} •{" "}
                    {dressOccasion || "Application Tag"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: WEBSITE INFO + REQUIRED COVER & SECTION CARDS (IMAGE + TEXT) + CONSTANT SHOP/OWNER PHOTOS + DRESS CARDS */}
        {activeTab === "cards" && (
          <div className="mt-6 space-y-8">
            {/* Storefront Information & Leadership Copy Editor */}
            <form
              onSubmit={handleSaveSiteInfo}
              className="rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-maroon-800/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-600">
                    Website Information Control
                  </p>
                  <h2 className="font-serif text-2xl font-medium text-maroon-900">
                    Edit Storefront Headline, Contact Info &amp; Owner Details
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Update hero copy, showroom timings, address, and proprietor
                    bios/numbers — changes save to MongoDB and reflect live on the homepage.
                  </p>
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-maroon-800 px-5 py-2.5 text-xs font-semibold text-ivory-50 transition hover:bg-maroon-700"
                >
                  Save Website Information
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Hero Badge / Eyebrow
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.eyebrow}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, eyebrow: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Hero Main Headline
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.title}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, title: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Hero Accent Subtitle
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.italicTitle}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, italicTitle: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Hero Introduction Paragraph
                  </label>
                  <textarea
                    rows={2}
                    value={currentSiteInfo.subtitle}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, subtitle: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Showroom Short Address
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.address}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, address: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Shop Timings
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.hours}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, hours: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Primary Showroom Phone
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.phone}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, phone: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Rocky (Rakesh) Mobile
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.rockyMobile}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, rockyMobile: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Raviendra (Ravi) Mobile
                  </label>
                  <input
                    type="text"
                    value={currentSiteInfo.raviMobile}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, raviMobile: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Business Email
                  </label>
                  <input
                    type="email"
                    value={currentSiteInfo.email}
                    onChange={(e) =>
                      setSiteInfoForm({ ...currentSiteInfo, email: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    Combined Owners Note (Rocky &amp; Raviendra)
                  </label>
                  <textarea
                    rows={2}
                    value={currentSiteInfo.togetherSummary}
                    onChange={(e) =>
                      setSiteInfoForm({
                        ...currentSiteInfo,
                        togetherSummary: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-xs text-maroon-950"
                  />
                </div>
              </div>
            </form>

            {/* Required Cover & Section Cards (Image Upload/Crop + Title/Subtitle Text) */}
            <div className="rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-maroon-900">
                    Required Cover &amp; Section Cards — Image &amp; Text Editor
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Cover photos stay permanently until you manually change or
                    delete them — they are never auto-deleted after 3 months.
                  </p>
                </div>
                <span className="rounded-full border border-gold-500/40 bg-gold-400/15 px-3 py-1 text-[11px] font-semibold text-maroon-900">
                  {coverAndSectionCards.length} Cover &amp; Showcase Cards
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {coverAndSectionCards.map((slot) => {
                  const uploaded = uploads[slot.id];
                  const activeSrc = uploaded?.dataUrl || slot.defaultSrc;
                  const savedOverrides = slotTextOverrides?.[slot.id] || {};
                  const titleKey = slot.titleKey || "title";
                  const subtitleKey = slot.subtitleKey || "subtitle";
                  const currentTitle =
                    slotTextDrafts[slot.id]?.title ??
                    savedOverrides[titleKey] ??
                    slot.defaultTitle;
                  const currentSubtitle =
                    slotTextDrafts[slot.id]?.subtitle ??
                    savedOverrides[subtitleKey] ??
                    slot.defaultSubtitle;

                  return (
                    <div
                      key={slot.id}
                      className="flex flex-col justify-between rounded-xl border border-maroon-800/15 bg-white p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                            {slot.group}
                          </span>
                          {uploaded && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                              Custom Cover Active
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-1 font-serif text-base font-medium text-maroon-900">
                          {slot.label}
                        </p>
                        {activeSrc ? (
                          <img
                            src={activeSrc}
                            alt={slot.label}
                            style={{
                              objectPosition:
                                savedOverrides.laptopFocalPosition &&
                                savedOverrides.laptopFocalPosition !== "contain"
                                  ? savedOverrides.laptopFocalPosition
                                  : savedOverrides.focalPosition || "50% 50%",
                            }}
                            className={`mt-2.5 h-36 w-full rounded-lg ${
                              uploaded || activeSrc.includes("res.cloudinary.com") || activeSrc.startsWith("/api/media/") || activeSrc.startsWith("data:")
                                ? "bg-maroon-950 object-contain"
                                : "object-cover"
                            }`}
                          />
                        ) : (
                          <div className="mt-2.5 flex h-36 w-full flex-col items-center justify-center rounded-lg border border-dashed border-maroon-800/25 bg-ivory-100 text-center text-[11px] text-ink-muted">
                            <span>No image uploaded yet</span>
                            <span className="mt-0.5 text-[10px] opacity-75">
                              Click &ldquo;Change Cover&rdquo; to upload
                            </span>
                          </div>
                        )}

                        {slot.editableText && (
                          <div className="mt-3 space-y-2">
                            <input
                              type="text"
                              value={currentTitle}
                              onChange={(e) =>
                                setSlotTextDrafts((prev) => ({
                                  ...prev,
                                  [slot.id]: {
                                    title: e.target.value,
                                    subtitle: currentSubtitle,
                                  },
                                }))
                              }
                              placeholder="Card Title"
                              className="w-full rounded-md border border-maroon-800/20 bg-ivory-50/50 px-2.5 py-1.5 text-xs font-medium text-maroon-950 focus:border-maroon-800 focus:outline-none"
                            />
                            <input
                              type="text"
                              value={currentSubtitle}
                              onChange={(e) =>
                                setSlotTextDrafts((prev) => ({
                                  ...prev,
                                  [slot.id]: {
                                    title: currentTitle,
                                    subtitle: e.target.value,
                                  },
                                }))
                              }
                              placeholder="Subtitle"
                              className="w-full rounded-md border border-maroon-800/20 bg-ivory-50/50 px-2.5 py-1.5 text-xs text-ink-muted focus:border-maroon-800 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateSlotText(slot.id, {
                                  [titleKey]: currentTitle.trim() || slot.defaultTitle,
                                  [subtitleKey]: currentSubtitle.trim(),
                                })
                              }
                              className="w-full rounded-md border border-maroon-800/25 bg-ivory-100 py-1 text-[11px] font-semibold text-maroon-900 hover:bg-ivory-200"
                            >
                              Save Card Text
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-maroon-800/10 pt-2.5">
                        <label className="flex-1 cursor-pointer rounded-md bg-maroon-800 px-2.5 py-1.5 text-center text-[11px] font-semibold text-ivory-50 hover:bg-maroon-700">
                          Change Cover
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              openCropperFromFile(
                                e.target.files?.[0],
                                slot.aspect || "3/4",
                                `Crop ${slot.label}`,
                                (cropped, focalCss, laptopFocalCss) => {
                                  uploadSlotImage(slot.id, slot.label, cropped);
                                  if (focalCss || laptopFocalCss) {
                                    updateSlotText(slot.id, {
                                      focalPosition: focalCss || "50% 50%",
                                      laptopFocalPosition:
                                        laptopFocalCss || focalCss || "50% 50%",
                                    });
                                  }
                                }
                              );
                              e.target.value = "";
                            }}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            openCropperFromSrc(
                              activeSrc,
                              slot.aspect || "3/4",
                              `Crop ${slot.label}`,
                              (cropped, focalCss, laptopFocalCss) => {
                                uploadSlotImage(slot.id, slot.label, cropped);
                                if (focalCss || laptopFocalCss) {
                                  updateSlotText(slot.id, {
                                    focalPosition: focalCss || "50% 50%",
                                    laptopFocalPosition:
                                      laptopFocalCss || focalCss || "50% 50%",
                                  });
                                }
                              }
                            )
                          }
                          className="rounded-md border border-maroon-800/25 px-2.5 py-1.5 text-[11px] font-semibold text-maroon-900 hover:bg-ivory-200"
                        >
                          Crop
                        </button>
                        {uploaded && (
                          <button
                            type="button"
                            onClick={() => removeSlotImage(slot.id)}
                            className="rounded-md border border-maroon-800/25 px-2 py-1.5 text-[11px] font-semibold text-maroon-900 hover:bg-ivory-200"
                          >
                            Reset
                          </button>
                        )}
                        {slot.id !== "re-hero-cover" && (
                          <button
                            type="button"
                            onClick={() => deleteImageSlot(slot.id, slot.label)}
                            className="rounded-md border border-red-300 px-2 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Constant Shop & Owner Photos (Protected — Never Deleted or 3-Month Auto-Expired) */}
            <div className="rounded-2xl border border-emerald-700/25 bg-emerald-50/40 p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-maroon-900">
                      Constant Shop &amp; Owner Photos (Protected)
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Ravi &amp; Rocky&apos;s portraits and permanent showroom
                      interior/window photos always stay constant and are immune
                      to deletion and 3-month auto-removal.
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-semibold text-white">
                  Always Constant
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {constantProtectedSlots.map((cSlot) => (
                  <div
                    key={cSlot.id}
                    className="rounded-xl border border-emerald-700/20 bg-white p-3.5"
                  >
                    <p className="font-serif text-sm font-semibold text-maroon-900">
                      {cSlot.label}
                    </p>
                    <img
                      src={cSlot.src}
                      alt={cSlot.label}
                      className="mt-2 h-36 w-full rounded-lg object-cover object-center"
                    />
                    <p className="mt-2 text-[11px] text-emerald-800">
                      {cSlot.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* All Dress Cards: Edit Text, Crop/Replace Photo, or Remove */}
            <div className="rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-maroon-900">
                    All Product Cards — Edit Text, Crop Image or Remove
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Click &ldquo;Edit / Crop&rdquo; on any card to update its
                    title, material specs, application, or crop/replace its photo.
                  </p>
                </div>
                {hiddenDressIds.length > 0 && (
                  <button
                    type="button"
                    onClick={restoreHiddenDresses}
                    className="inline-flex items-center gap-1.5 rounded-md border border-maroon-800/25 bg-white px-3 py-1.5 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restore {hiddenDressIds.length} Removed Card(s)</span>
                  </button>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {dresses.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex flex-col justify-between rounded-xl border border-maroon-800/15 bg-white p-3.5"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-600">
                        {prod.categoryLabel}
                      </p>
                      <p className="mt-0.5 line-clamp-1 font-serif text-base font-medium text-maroon-900">
                        {prod.name}
                      </p>
                      <p className="line-clamp-1 text-[11px] text-ink-muted">
                        {prod.fabric}
                      </p>
                      {prod.image ? (
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="mt-2.5 h-36 w-full rounded-lg bg-maroon-950 object-contain"
                        />
                      ) : (
                        <div className="mt-2.5 flex h-36 w-full items-center justify-center rounded-lg border border-dashed border-maroon-800/25 bg-ivory-100 text-[11px] text-ink-muted">
                          No image uploaded
                        </div>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingDress({ ...prod })}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-maroon-800 px-2.5 py-1.5 text-[11px] font-semibold text-ivory-50 hover:bg-maroon-700"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>Edit / Crop</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeDressCard(prod.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-red-300 px-2.5 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ADD NEW COLLECTION */}
        {activeTab === "collections" && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddCollectionSubmit}
              className="space-y-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-medium text-maroon-900">
                  {editingColId ? "Edit Collection" : "Create a New Showroom Collection"}
                </h2>
                {editingColId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingColId(null);
                      setColTitle("");
                      setColEyebrow("");
                      setColDescription("");
                      setColImage("");
                    }}
                    className="rounded-md border border-maroon-800/25 px-3 py-1 text-xs font-medium text-maroon-900 hover:bg-ivory-200"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Collection Title *
                </label>
                <input
                  type="text"
                  required
                  value={colTitle}
                  onChange={(e) => setColTitle(e.target.value)}
                  placeholder="e.g. Modern Glass & Louver Series"
                  className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Tagline / Series
                  </label>
                  <input
                    type="text"
                    value={colEyebrow}
                    onChange={(e) => setColEyebrow(e.target.value)}
                    placeholder="e.g. Architectural Showcase"
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    Primary Product Category
                  </label>
                  <select
                    value={colCategory}
                    onChange={(e) => setColCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2.5 text-sm focus:border-maroon-800 focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Collection Description
                </label>
                <textarea
                  rows={3}
                  value={colDescription}
                  onChange={(e) => setColDescription(e.target.value)}
                  placeholder="Describe the craftsmanship and mood of this new collection..."
                  className="mt-1.5 w-full rounded-lg border border-maroon-800/20 bg-white px-3.5 py-2 text-sm focus:border-maroon-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                  Collection Cover Photo (Optional, Crop Supported)
                </label>
                <label className="mt-2 inline-block cursor-pointer rounded-md bg-maroon-800 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-maroon-700">
                  Choose &amp; Crop Cover
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      openCropperFromFile(
                        e.target.files?.[0],
                        "3/4",
                        "Crop Collection Cover",
                        (cropped) => setColImage(cropped)
                      );
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>
                {colImage && (
                  <img
                    src={colImage}
                    alt="Collection cover"
                    className="mt-3 h-36 w-full rounded-lg object-cover object-bottom"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-maroon-800 py-3 text-sm font-semibold text-ivory-50 hover:bg-maroon-700"
              >
                {editingColId ? "Save Collection Updates" : "Create New Collection"}
              </button>
            </form>

            <div className="space-y-4 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card lg:col-span-6">
              <h3 className="font-serif text-2xl font-medium text-maroon-900">
                All Live Collections ({collections.length})
              </h3>
              {collections.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  No collections active right now. Create a new collection on the left.
                </p>
              ) : (
                <div className="space-y-3">
                  {collections.map((col) => (
                    <div
                      key={col.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-maroon-800/15 bg-white p-4"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        {col.image && (
                          <img
                            src={col.image}
                            alt={col.title}
                            className="h-14 w-14 shrink-0 rounded-lg object-cover"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                            {col.eyebrow}
                          </p>
                          <p className="truncate font-serif text-lg font-medium text-maroon-900">
                            {col.title}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingColId(col.id);
                            setColTitle(col.title || "");
                            setColEyebrow(col.eyebrow || "");
                            setColDescription(col.description || "");
                            setColCategory(col.categories?.[0] || CATEGORIES[0].id);
                            setColImage(col.image || "");
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-maroon-800/25 px-3 py-1.5 text-xs font-medium text-maroon-900 hover:bg-ivory-200"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (editingColId === col.id) {
                              setEditingColId(null);
                            }
                            removeCustomCollection(col.id);
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-red-300 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5.5: REVIEWS QR CODE GENERATOR */}
        {activeTab === "reviews-qr" && (
          <div className="mt-6 space-y-6">
            <ReviewsQrCard allowCustomUrl />
          </div>
        )}

        {/* TAB 6: USERS & ROLES MANAGEMENT */}
        {activeTab === "accounts" && (
          <div className="mt-6 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-medium text-maroon-900">
                  Registered Accounts &amp; Role Control
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  First user registers as Admin; subsequent users register as User.
                  Admins can promote or demote any account here.
                </p>
              </div>
              <button
                type="button"
                onClick={fetchAdminUsers}
                className="rounded-lg border border-maroon-800/25 bg-white px-4 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200"
              >
                Refresh List
              </button>
            </div>

            {usersError && (
              <div className="mt-4 rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                {usersError}
              </div>
            )}

            {usersLoading ? (
              <p className="mt-6 text-sm text-ink-muted">Loading users from MongoDB...</p>
            ) : adminUsersList.length === 0 ? (
              <p className="mt-6 text-sm text-ink-muted">
                No accounts loaded yet (verify MongoDB Atlas Network Access IP whitelist).
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {adminUsersList.map((acc) => (
                  <div
                    key={acc.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-maroon-800/15 bg-white p-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-serif text-lg font-medium text-maroon-900">
                          {acc.name}
                        </p>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                            acc.role === "admin"
                              ? "bg-maroon-800 text-gold-300"
                              : "bg-ivory-200 text-ink-dark"
                          }`}
                        >
                          {acc.role}
                        </span>
                      </div>
                      <p className="truncate text-xs text-ink-muted">
                        {acc.email} • {acc.phone}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleUserRole(
                            acc.id,
                            acc.role === "admin" ? "user" : "admin"
                          )
                        }
                        className="rounded-lg border border-maroon-800/25 px-3 py-1.5 text-xs font-semibold text-maroon-900 transition hover:bg-maroon-800 hover:text-ivory-50"
                      >
                        {acc.role === "admin" ? "Set as User" : "Make Admin"}
                      </button>
                      {String(currentUser?.id || "") !== String(acc.id) && (
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(acc.id, acc.name)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: 3-MONTH AUTO-EXPIRY MONITOR */}
        {activeTab === "manage" && (
          <div className="mt-6 rounded-2xl border border-maroon-800/15 bg-ivory-50 p-6 shadow-card">
            <h2 className="font-serif text-2xl font-medium text-maroon-900">
              Active Uploaded Photos &amp; 3-Month Auto-Delete Monitor
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Only extra uploaded product, rail, and category photos
              automatically delete after 90 days (3 months), with a reminder
              notice at 14 days remaining. Cover and constant shop/owner photos
              remain permanent until manually changed or deleted by the owner.
            </p>

            {uploadedRecords.length === 0 ? (
              <div className="mt-8 rounded-xl border border-dashed border-maroon-800/20 bg-white p-10 text-center">
                <p className="font-serif text-xl text-maroon-900">
                  No uploaded photos yet
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Upload or crop any photo in the tabs above to track its
                  3-month schedule here.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {uploadedRecords.map((rec) => {
                  const daysLeft = nowMs
                    ? Math.max(
                        0,
                        Math.ceil(
                          (rec.expiresAt - nowMs) / (24 * 60 * 60 * 1000)
                        )
                      )
                    : 90;
                  const expiringSoon = daysLeft <= 14;

                  return (
                    <div
                      key={`${rec.kind}-${rec.id}`}
                      className={`flex flex-col gap-4 rounded-xl border bg-white p-4 sm:flex-row ${
                        expiringSoon
                          ? "border-amber-500 bg-amber-50/40"
                          : "border-maroon-800/15"
                      }`}
                    >
                      <img
                        src={rec.dataUrl}
                        alt={rec.label}
                        className="h-28 w-full shrink-0 rounded-lg object-cover sm:w-28"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-lg font-medium text-maroon-900">
                              {rec.label}
                            </h3>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                                expiringSoon
                                  ? "bg-amber-200 text-amber-950"
                                  : "bg-ivory-100 text-maroon-800"
                              }`}
                            >
                              {daysLeft} days left
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-ink-muted">
                            Uploaded: {formatDate(rec.uploadedAt)} • Auto-deletes:{" "}
                            {formatDate(rec.expiresAt)}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (rec.kind === "dress") removeCustomDress(rec.id);
                              else if (rec.kind === "rail") removeRailCard(rec.id);
                              else if (rec.kind === "category")
                                removeCustomCategory(rec.id);
                              else removeSlotImage(rec.id);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove Image</span>
                          </button>

                          {(rec.kind === "slot" || rec.kind === "dress") && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  simulateImageAgeDays(rec.kind, rec.id, 82)
                                }
                                className="rounded-md border border-amber-400/60 bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium text-amber-900 hover:bg-amber-100"
                              >
                                Test: 82d Old (Warn)
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  simulateImageAgeDays(rec.kind, rec.id, 91)
                                }
                                className="rounded-md border border-maroon-800/20 bg-ivory-50 px-2.5 py-1.5 text-[11px] font-medium text-maroon-900 hover:bg-ivory-200"
                              >
                                Test: 91d Old (Auto-Delete)
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* EDIT EXISTING DRESS CARD MODAL */}
      {editingDress && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveDressEdit}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-gold-400/35 bg-ivory-50 p-6 text-ink-dark shadow-royal"
          >
            <div className="flex items-center justify-between border-b border-maroon-800/15 pb-3">
              <h3 className="font-serif text-2xl font-medium text-maroon-900">
                Edit Card Text &amp; Image
              </h3>
              <button
                type="button"
                onClick={() => setEditingDress(null)}
                className="text-xs font-semibold text-maroon-800 hover:underline"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <img
                  src={editingDress.image}
                  alt={editingDress.name}
                  className="h-36 w-28 shrink-0 rounded-xl object-cover object-bottom"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openCropperFromSrc(
                        editingDress.image,
                        "3/4",
                        "Crop & Frame Product Photo",
                        (cropped) =>
                          setEditingDress((prev) => ({ ...prev, image: cropped }))
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-maroon-800 px-3.5 py-2 text-xs font-semibold text-ivory-50 hover:bg-maroon-700"
                  >
                    <Crop className="h-3.5 w-3.5" />
                    <span>Crop Current Image</span>
                  </button>
                  <label className="cursor-pointer rounded-lg border border-maroon-800/30 bg-white px-3.5 py-2 text-xs font-semibold text-maroon-900 hover:bg-ivory-200">
                    Upload &amp; Crop New
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        openCropperFromFile(
                          e.target.files?.[0],
                          "3/4",
                          "Crop Replacement Photo",
                          (cropped) =>
                            setEditingDress((prev) => ({
                              ...prev,
                              image: cropped,
                            }))
                        );
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-maroon-900">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingDress.name}
                    onChange={(e) =>
                      setEditingDress({ ...editingDress, name: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-maroon-900">
                    Category
                  </label>
                  <select
                    value={editingDress.category}
                    onChange={(e) =>
                      setEditingDress({
                        ...editingDress,
                        category: e.target.value,
                        subcategory: "",
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm"
                  >
                    {(categoriesList || CATEGORIES)
                      .filter((c) => !c.parentId)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                  </select>
                  {(categoriesList || []).some(
                    (c) => c.parentId === editingDress.category
                  ) && (
                    <select
                      value={editingDress.subcategory || ""}
                      onChange={(e) =>
                        setEditingDress({
                          ...editingDress,
                          subcategory: e.target.value,
                        })
                      }
                      className="mt-2 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-1.5 text-xs"
                    >
                      <option value="">Subcategory (Optional)</option>
                      {(categoriesList || [])
                        .filter((c) => c.parentId === editingDress.category)
                        .map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            ↳ {sub.name}
                          </option>
                        ))}
                    </select>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-maroon-900">
                    Brands / Material Subtitle
                  </label>
                  <input
                    type="text"
                    value={editingDress.fabric}
                    onChange={(e) =>
                      setEditingDress({
                        ...editingDress,
                        fabric: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-maroon-900">
                    Application / Tag
                  </label>
                  <input
                    type="text"
                    value={editingDress.occasion}
                    onChange={(e) =>
                      setEditingDress({
                        ...editingDress,
                        occasion: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-semibold uppercase text-maroon-900">
                    Description
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingDress({
                        ...editingDress,
                        description: getSuggestedDescription(
                          editingDress.category,
                          editingDress.name,
                          editingDress.fabric
                        ),
                      })
                    }
                    className="text-[11px] font-semibold text-maroon-800 underline hover:text-gold-600"
                  >
                    Suggest Description
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={editingDress.description}
                  onChange={(e) =>
                    setEditingDress({
                      ...editingDress,
                      description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-maroon-800/20 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingDress(null)}
                className="rounded-lg border border-maroon-800/25 px-4 py-2 text-xs font-semibold text-maroon-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-maroon-800 px-5 py-2 text-xs font-semibold text-ivory-50 hover:bg-maroon-700"
              >
                Save Card Updates
              </button>
            </div>
          </form>
        </div>
      )}

      {/* INTERACTIVE CROP & REVEAL MODAL */}
      {cropSession && (
        <ImageCropEditor
          src={cropSession.src}
          initialAspect={cropSession.aspect}
          title={cropSession.title}
          onCancel={() => setCropSession(null)}
          onApply={(croppedDataUrl, focalCss, laptopFocalCss) => {
            cropSession.onDone(croppedDataUrl, focalCss, laptopFocalCss);
            setCropSession(null);
          }}
        />
      )}
    </div>
  );
}
