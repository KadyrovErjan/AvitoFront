const BASE_URL = 'http://51.21.248.6/ru';

// --- Auth helpers ---
export const getToken = () => localStorage.getItem('access_token');
export const getRefresh = () => localStorage.getItem('refresh_token');
export const saveTokens = (access, refresh) => {
  localStorage.setItem('access_token', access);
  localStorage.setItem('refresh_token', refresh);
};
export const clearTokens = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('user');
};

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

const headers = () => ({ 'Content-Type': 'application/json' });

async function request(url, options = {}) {
  const res = await fetch(`${BASE_URL}${url}`, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw err;
  }
  if (res.status === 204 || res.status === 205) return null;
  return res.json();
}

// --- Auth ---
export const register = (data) =>
  request('/register/', { method: 'POST', headers: headers(), body: JSON.stringify(data) });

export const login = (data) =>
  request('/login/', { method: 'POST', headers: headers(), body: JSON.stringify(data) });

export const logout = (refresh) =>
  request('/logout/', { method: 'POST', headers: authHeaders(), body: JSON.stringify({ refresh }) });

// --- Products ---
export const getProducts = (params = '') =>
  request(`/product/${params}`);

export const getProduct = (id) =>
  request(`/product/${id}/`);

// --- Categories ---
export const getCategories = () => request('/category/');
export const getCategory = (id) => request(`/category/${id}/`);

// --- SubCategories ---
export const getSubCategories = () => request('/sub_category/');
export const getSubCategory = (id) => request(`/sub_category/${id}/`);

// --- Cart ---
export const getCart = () =>
  request('/cart/', { headers: authHeaders() });

export const addToCart = (product_id, quantity = 1) =>
  request('/cart_item/', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ product_id, quantity }),
  });

export const updateCartItem = (id, quantity) =>
  request(`/cart_item/${id}/`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ quantity }),
  });

export const deleteCartItem = (id) =>
  request(`/cart_item/${id}/`, { method: 'DELETE', headers: authHeaders() });

// --- Favorites ---
export const getFavorites = () =>
  request('/favorite/', { headers: authHeaders() });

export const addToFavorite = (product_id) =>
  request('/favorite_item/', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ product_id }),
  });

export const removeFromFavorite = (id) =>
  request(`/favorite_item/${id}`, { method: 'DELETE', headers: authHeaders() });

// --- Reviews ---
export const getReviews = () => request('/review/');
export const addReview = (data) =>
  request('/review/', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) });

export const deleteReview = (id) =>
  request(`/review/${id}/`, { method: 'DELETE', headers: authHeaders() });
