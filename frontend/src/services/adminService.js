import { apiRequest } from './apiClient';

export function fetchAdminOverview() {
  return apiRequest('/admin/overview');
}

// Categories
export function fetchAdminCategories() {
  return apiRequest('/admin/categories');
}
export function createAdminCategory(payload) {
  return apiRequest('/admin/categories', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
export function updateAdminCategory(id, payload) {
  return apiRequest(`/admin/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}
export function deleteAdminCategory(id) {
  return apiRequest(`/admin/categories/${id}`, { method: 'DELETE' });
}

// Products & Uploads
export function fetchAdminProducts({ q = '', categoryId = '' } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (categoryId) params.set('category_id', String(categoryId));
  const query = params.toString();
  return apiRequest(`/admin/products${query ? `?${query}` : ''}`);
}
export function createAdminProduct(payload) {
  return apiRequest('/admin/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
export function updateAdminProduct(id, payload) {
  return apiRequest(`/admin/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}
export function deleteAdminProduct(id) {
  return apiRequest(`/admin/products/${id}`, { method: 'DELETE' });
}
export function uploadProductImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  return apiRequest('/admin/uploads', {
    method: 'POST',
    body: formData,
  });
}

// Enquiries
export function fetchAdminEnquiries({ status = '', q = '', page = 1 } = {}) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (q) params.set('q', q);
  params.set('page', String(page));
  return apiRequest(`/admin/enquiries?${params.toString()}`);
}
export function updateAdminEnquiryStatus(id, status) {
  return apiRequest(`/admin/enquiries/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

// Settings
export function fetchAdminSettings() {
  return apiRequest('/admin/settings');
}
export function updateAdminSettings(settingsList) {
  return apiRequest('/admin/settings', {
    method: 'PUT',
    body: JSON.stringify({ settings: settingsList }),
  });
}
