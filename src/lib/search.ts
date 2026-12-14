/**
 * Normalizes text for accent-insensitive Vietnamese and Latin search.
 * Decomposes Unicode combining marks (NFD) and folds `đ`/`Đ` to `d`.
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .trim()
    .toLowerCase();
}
