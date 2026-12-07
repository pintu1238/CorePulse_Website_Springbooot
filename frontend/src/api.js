import { FALLBACK } from "./catalog";

async function request(path, options) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    const error = new Error(text || res.statusText);
    error.status = res.status;
    throw error;
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function loadProducts() {
  try {
    const data = await request("/api/products");
    if (Array.isArray(data) && data.length) return data;
  } catch {
    /* backend not running yet */
  }
  return FALLBACK;
}

export async function loadProduct(slug) {
  try {
    return await request(`/api/products/${slug}`);
  } catch {
    return FALLBACK.find((p) => p.slug === slug) || null;
  }
}

export const api = {
  register: (body) => request("/api/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  newsletter: (email) => request("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) }),
  contact: (body) => request("/api/contact", { method: "POST", body: JSON.stringify(body) }),
  placeOrder: (body) => request("/api/orders", { method: "POST", body: JSON.stringify(body) }),
  track: (number, email) => request(`/api/orders/track?number=${encodeURIComponent(number)}&email=${encodeURIComponent(email)}`),
};
