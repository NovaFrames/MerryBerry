import initialCatalog from "../assets/products/catalog.json";
import { getProducts } from "./service";

const cacheKey = "merryberry:product-catalog:v1";
const maxAge = 15 * 60 * 1000;
const imageUrls = import.meta.glob("../assets/products/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const bundledImages = new Map(initialCatalog.map(({ id, imageSource }) => [
  id,
  { imageSource, image: imageUrls[`../assets/products/${id}.webp`] },
]));

const bundledProducts = initialCatalog.map(({ id, name, category, description }) => ({
  id,
  name,
  category,
  description,
  image: bundledImages.get(id).image,
}));

let memoryCache;
let pendingRefresh;
let cacheRevision = 0;

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (Number.isFinite(cached?.fetchedAt) && Array.isArray(cached.products) &&
        cached.products.every((product) => typeof product?.id === "string")) {
      return cached;
    }
  } catch {
    // The menu is still usable when browser storage is blocked or corrupted.
  }
  return memoryCache;
}

function writeCache(cache) {
  memoryCache = cache;
  try {
    localStorage.setItem(cacheKey, JSON.stringify(cache));
  } catch {
    // Keep the catalog in memory for this visit when browser storage is unavailable.
  }
}

function withBundledImage(product) {
  const bundled = bundledImages.get(product.id);
  if (!bundled?.image || !product.image) return product;

  try {
    const remote = new URL(product.image);
    // Match the Storage object path so a new upload uses the latest photo.
    if (bundled.imageSource === remote.origin + remote.pathname) {
      return { ...product, image: bundled.image };
    }
  } catch {
    // Other image sources can be rendered as supplied.
  }
  return product;
}

export function getCachedCatalog() {
  const cache = readCache();
  return cache ? cache.products.map(withBundledImage) : bundledProducts;
}

export function refreshCatalog() {
  const cache = readCache();
  const age = cache ? Date.now() - cache.fetchedAt : Infinity;
  if (age >= 0 && age < maxAge) return Promise.resolve(cache.products.map(withBundledImage));

  if (!pendingRefresh) {
    const revision = cacheRevision;
    const refresh = getProducts()
      .then((products) => {
        const catalog = products.map(({ id, name, category, description, image }) => ({
          id, name, category, description, image,
        }));
        if (revision !== cacheRevision) return refreshCatalog();

        writeCache({ fetchedAt: Date.now(), products: catalog });
        return catalog.map(withBundledImage);
      })
      .finally(() => {
        if (pendingRefresh === refresh) pendingRefresh = undefined;
      });
    pendingRefresh = refresh;
  }
  return pendingRefresh;
}

export function invalidateCatalog() {
  cacheRevision += 1;
  pendingRefresh = undefined;
  const cache = readCache();
  if (cache) writeCache({ ...cache, fetchedAt: 0 });
}
