import { apiRequest } from './apiClient';

export async function submitEnquiry(payload) {
  return apiRequest('/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
