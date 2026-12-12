export function linkedInExcerpt(text) {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (normalized.length <= 180) return normalized;

  const boundary = normalized.lastIndexOf(" ", 179);
  if (boundary > 0) return normalized.slice(0, boundary) + "…";

  // A single long token (usually a URL) may have no word boundary.
  return normalized.slice(0, 179).replace(/[\uD800-\uDBFF]$/, "") + "…";
}
