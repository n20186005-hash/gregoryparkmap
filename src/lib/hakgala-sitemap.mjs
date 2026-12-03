// Normalize only the new garden page to its canonical URL.
/** @param {string | URL} site */
export function hakgalaSitemapSerializer(site) {
  const canonical = new URL('/hakgala-botanic-gardens', site).toString();
  return (/** @type {import('@astrojs/sitemap').SitemapItem} */ item) => item.url === `${canonical}/` ? { ...item, url: canonical } : item;
}
