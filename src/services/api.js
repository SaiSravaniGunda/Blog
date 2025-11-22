const API_BASE_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

const handleResponse = async (res) => {
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || 'Failed to fetch content');
  }
  return res.json();
};

const normalizePayload = (payload) => {
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload)) return payload;
  if (payload?.data) return [payload.data];
  return payload ? [payload] : [];
};

const request = async (path) => {
  const response = await fetch(`${API_BASE_URL}${path}`);
  return handleResponse(response);
};

export const getPosts = async () => {
  const payload = await request('/api/posts?populate=*');
  return normalizePayload(payload);
};

export const getPostBySlug = async (slug) => {
  const payload = await request(
    `/api/posts?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  return normalizePayload(payload)[0];
};

export const getPostsByCategory = async (categoryName) => {
  const payload = await request(
    `/api/posts?filters[category][name][$eq]=${encodeURIComponent(categoryName)}&populate=*`
  );
  return normalizePayload(payload);
};

export const getMediaUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `${API_BASE_URL}${url}`;
};
export const getPostsByTag = async (tag) => {
  const payload = await request(
    `/api/posts?filters[tags][name][$containsi]=${encodeURIComponent(tag)}&populate=*`
  );
  return normalizePayload(payload);
};


export { API_BASE_URL };

