const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export async function getArtisanServices(artisanId) {
  const response = await fetch(`${API_URL}/services?artisanId=${artisanId}`);
  const data = await response.json();

  if (!response.ok) throw new Error(data.message || "Could not load services.");
  return data.services;
}

function getAccessToken() {
  return localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");
}

async function request(path, options = {}) {
  const token = getAccessToken();
  if (!token) throw new Error("Please log in to continue.");

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...options.headers },
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (!response.ok) throw new Error(data.message || "Something went wrong.");
  return data;
}

export async function getMyServices() {
  return (await request("/services/mine")).services;
}

export async function createService(input) {
  return (await request("/services", { method: "POST", body: JSON.stringify(input) })).service;
}

export async function updateService(serviceId, input) {
  return (await request(`/services/${serviceId}`, { method: "PATCH", body: JSON.stringify(input) })).service;
}

export async function deleteService(serviceId) {
  await request(`/services/${serviceId}`, { method: "DELETE" });
}
