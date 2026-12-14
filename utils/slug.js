export function getBySlug(items, slug) {
  return items.find((item) => item.slug === slug);
}
