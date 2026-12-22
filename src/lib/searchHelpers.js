export function normalizeSearchText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/\bsilic\b/g, "sleek")
    .replace(/\bhattich\b/g, "hettich")
    .replace(/\bpear\b/g, "pearl")
    .replace(/\belisa\b/g, "elica")
    .replace(/\bcharcol\b/g, "charcoal")
    .replace(/\bmortize\b/g, "mortise")
    .replace(/\bkaanch\b|\bkanch\b/g, "glass")
    .replace(/\bply\b/g, "plywood")
    .replace(/\bglasses\b/g, "glass")
    .replace(/\blaminates\b/g, "laminate")
    .replace(/\bhandles\b/g, "handle")
    .replace(/\bdoors\b/g, "door")
    .replace(/\brailings\b/g, "railing")
    .replace(/\bchimneys\b/g, "chimney")
    .replace(/\bpanels\b/g, "panel")
    .replace(/\blouvers\b/g, "louver")
    .replace(/\bsheets\b/g, "sheet")
    .replace(/\blights\b/g, "light")
    .replace(/\bkitchens\b/g, "kitchen")
    .replace(/\binteriors\b/g, "interior")
    .replace(/\baccessories\b/g, "accessory")
    .replace(/\bbasins\b/g, "basin")
    .replace(/\bsinks\b/g, "sink")
    .replace(/\blocks\b/g, "lock")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchesDressSearch(item, query) {
  const normQuery = normalizeSearchText(query);
  if (!normQuery) return true;

  const haystack = normalizeSearchText(
    [
      item.name,
      item.title,
      item.shortName,
      item.categoryLabel,
      item.category,
      item.subcategoryLabel,
      item.parentLabel,
      item.fabric,
      item.work,
      item.occasion,
      item.description,
      item.detail,
      item.tagline,
      item.color,
      item.blouse,
    ].join(" ")
  );

  if (haystack.includes(normQuery)) return true;

  const words = normQuery.split(" ").filter(Boolean);
  return words.every((w) => haystack.includes(w));
}
