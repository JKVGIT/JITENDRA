/**
 * Single source of truth for browser routes.
 * Every visible section has a real URL path (no hashes).
 */
export const pagePaths = {
  overview: "/",
  work: "/work",
  about: "/about",
  journey: "/journey",
  contact: "/contact",
};

export const pathFor = (id) => pagePaths[id] || pagePaths.overview;

export const pageFromPath = (pathname = "/") => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const entry = Object.entries(pagePaths).find(([, path]) => path === clean);
  return entry ? entry[0] : null;
};

export const legacyHashToPath = (hash = "") => {
  const id = hash.replace(/^#\/?/, "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(pagePaths, id) ? pagePaths[id] : null;
};
