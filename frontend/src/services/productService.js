import { apiRequest } from './apiClient';

export async function fetchProducts({ q = '', category = '', featured = false, page = 1, perPage = 12 } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (category) params.set('category', category);
  if (featured) params.set('featured', 'true');
  params.set('page', String(page));
  params.set('per_page', String(perPage));

  return apiRequest(`/products?${params.toString()}`);
}

export async function fetchProductBySlug(slug) {
  const data = await apiRequest(`/products/${encodeURIComponent(slug)}`);
  return data?.product || null;
}

