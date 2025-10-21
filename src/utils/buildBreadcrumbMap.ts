// utils/breadcrumbUtils.ts

export interface FlatMenuData {
  [displayName: string]: {
    id: string;
    url: string;
  };
}

export interface BreadcrumbEntry {
  name: string;
  hasHash: boolean;
}

/**
 * Build a map from URL path → { name, hasHash }.
 * - `hasHash` is true if the original URL ended with `#`.
 */
export default function buildBreadcrumbMap(
  flatData: FlatMenuData
): Record<string, BreadcrumbEntry> {
  const map: Record<string, BreadcrumbEntry> = {};

  Object.entries(flatData).forEach(([name, { url }]) => {
    // 1. Detect trailing hash (exactly at the end, ignoring whitespace)
    const hasHash = url?.trim()?.endsWith("#");

    // 2. Remove any hash or query string before parsing
    const cleanUrl = url?.split(/[?#]/)[0];

    // 3. Parse pathname relative to current origin
    const { pathname } = new URL(cleanUrl, window.location.origin);
    const pathKey = pathname === "" ? "/" : pathname;

    // 4. Store both the display name and hash-flag
    map[pathKey] = { name, hasHash };
  });
  return map;
}
