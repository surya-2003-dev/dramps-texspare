import { apiRequest } from './apiClient';

export async function fetchCategories({ featured = false } = {}) {
  const query = featured ? '?featured=true' : '';
  const data = await apiRequest(`/categories${query}`);
  return data?.categories || [];
}
