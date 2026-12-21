// Central application configuration.
export const BACKEND_BASE_URL =
  process.env.REACT_APP_BACKEND_URL || 'http://localhost:8081';

export const API_BASE_URL = `${BACKEND_BASE_URL}/api`;

export const resolveImageUrl = (pathOrUrl) => {
  if (!pathOrUrl) return '';
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;

  // Product catalogue images are bundled with the React app.
  if (pathOrUrl.startsWith('/types/')) return pathOrUrl;

  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${BACKEND_BASE_URL}${normalized}`;
};
