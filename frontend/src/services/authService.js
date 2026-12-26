import { apiRequest } from './apiClient';

export async function loginAdmin(username, password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function logoutAdmin() {
  return apiRequest('/auth/logout', {
    method: 'POST',
  });
}

export async function fetchCurrentAdmin() {
  return apiRequest('/auth/me');
}
