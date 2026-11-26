const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function getAccessToken() {
  return localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");
}

async function request(path, options = {}) {
  const token = getAccessToken();

  if (!token) throw new Error("Please log in to continue.");

  const response = await fetch(`${API_URL}/admin${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) throw new Error(data?.message || "Admin request failed.");
  return data;
}

export async function getAdminDashboard() {
  const data = await request("/dashboard");
  return data.summary;
}

export async function getAdminUsers(role) {
  const query = role ? `?role=${encodeURIComponent(role)}` : "";
  const data = await request(`/users${query}`);
  return data.users;
}

export async function getAdminArtisans() {
  const data = await request("/artisans");
  return data.artisans;
}

export async function setAdminArtisanVerification(artisanId, isVerified) {
  const data = await request(`/artisans/${artisanId}/verification`, {
    method: "PATCH",
    body: JSON.stringify({ isVerified }),
  });
  return data.artisan;
}

export async function getAdminRequests() {
  const data = await request("/requests");
  return data.requests;
}
