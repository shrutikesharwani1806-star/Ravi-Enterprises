import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { tryConnectDatabase } from "@/lib/mongodb";
import CustomItem from "@/models/CustomItem";
import StoreConfig from "@/models/StoreConfig";

export const dynamic = "force-dynamic";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ravienterprisesre.com";
const siteUrl = rawSiteUrl.replace(/\/+$/, "");

const LEGACY_CLOTHING_CATEGORIES = new Set([
  "bridal-lehenga",
  "bridal-saree",
  "saree",
  "sarees",
  "lehenga",
  "poshak",
  "suits",
  "party-wear",
]);

function isLegacyClothingItem(item) {
  if (!item) return false;
  if (LEGACY_CLOTHING_CATEGORIES.has(String(item.category || "").toLowerCase())) {
    return true;
  }
  const text = `${item.subtitle || ""} ${item.work || ""} ${item.description || ""}`.toLowerCase();
  return text.includes("lakshmi saree sansar");
}

function toIsoDate(value, fallback) {
  if (!value) return fallback;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toISOString().split("T")[0];
}

export default async function sitemap() {
  const today = new Date().toISOString().split("T")[0];
  const now = Date.now();

  let hiddenDressIds = new Set();
  let hiddenCategoryIds = new Set();
  let dressOverrides = {};
  let customProducts = [];
  let customCategories = [];

  try {
    const dbStatus = await tryConnectDatabase();
    if (dbStatus.connected) {
      const [config, items] = await Promise.all([
        StoreConfig.findOne({ key: "main" }).lean(),
        CustomItem.find({ kind: { $in: ["dress", "category"] } }).lean(),
      ]);

      hiddenDressIds = new Set(config?.hiddenDressIds || []);
      hiddenCategoryIds = new Set(config?.hiddenCategoryIds || []);
      dressOverrides = config?.dressOverrides || {};

      for (const item of items) {
        if (item.expiresAt && now >= item.expiresAt) continue;
        const payload = item.payload || {};
        if (item.kind === "dress" && !isLegacyClothingItem(payload)) {
          customProducts.push({ ...payload, updatedAt: item.updatedAt });
        } else if (item.kind === "category" && !isLegacyClothingItem(payload)) {
          customCategories.push({ ...payload, updatedAt: item.updatedAt });
        }
      }
    }
  } catch {
    // Fall back to static catalog entries when database is unavailable
  }

  const staticRoutes = [
    {
      url: `${siteUrl}/`,
      lastModified: today,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/shop`,
      lastModified: today,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/collections`,
      lastModified: today,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/styling-guide`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/our-story`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      lastModified: today,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const seenCategoryIds = new Set();
  const categoryRoutes = [];
  for (const cat of [...CATEGORIES, ...customCategories]) {
    if (!cat?.id || cat.parentId) continue;
    if (hiddenCategoryIds.has(cat.id) || seenCategoryIds.has(cat.id)) continue;
    seenCategoryIds.add(cat.id);
    categoryRoutes.push({
      url: `${siteUrl}/shop?category=${encodeURIComponent(cat.id)}`,
      lastModified: toIsoDate(cat.updatedAt, today),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  const seenSlugs = new Set();
  const productRoutes = [];
  const allProducts = [
    ...customProducts,
    ...PRODUCTS.filter((p) => !hiddenDressIds.has(p.id)).map((p) => ({
      ...p,
      ...(dressOverrides[p.id] || {}),
    })),
  ];

  for (const product of allProducts) {
    const slug = String(product?.slug || "").trim();
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    productRoutes.push({
      url: `${siteUrl}/product/${encodeURIComponent(slug)}`,
      lastModified: toIsoDate(product.updatedAt, today),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
