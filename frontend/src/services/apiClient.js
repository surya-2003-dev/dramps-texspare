const API_BASE = '/api';
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

let cachedCsrfToken = null;

export async function getCsrfToken({ forceRefresh = false } = {}) {
  if (cachedCsrfToken && !forceRefresh) {
    return cachedCsrfToken;
  }
  const response = await fetch(`${API_BASE}/csrf-token`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error('Could not initialize security token.');
  }
  const data = await response.json();
  cachedCsrfToken = data?.csrf_token || null;
  return cachedCsrfToken;
}

export async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    ...(options.headers || {}),
  };

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  if (!isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (MUTATING_METHODS.has(method) && !headers['X-CSRFToken']) {
    const token = await getCsrfToken();
    if (token) {
      headers['X-CSRFToken'] = token;
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    method,
    credentials: 'include',
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    // Clear cached CSRF token on 400 CSRF failures so next attempt refreshes cleanly.
    if (response.status === 400 && data?.error?.toLowerCase().includes('csrf')) {
      cachedCsrfToken = null;
    }
    const message = data?.error || `Request failed with status ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}
