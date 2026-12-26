import { apiRequest } from './apiClient';

export async function fetchPublicSettings() {
  const data = await apiRequest('/settings/public');
  return data?.settings || {};
}
