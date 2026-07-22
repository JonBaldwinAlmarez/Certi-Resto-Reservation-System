const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || "API request failed");
    error.response = data;
    throw error;
  }

  return data;
}

export async function getReservations() {
  const response = await request("/reservations");
  return response.data;
}

export async function getDashboardStatistics() {
  const response = await request("/reservations/statistics");
  return response.data;
}

export async function getReservation(id) {
  const response = await request(`/reservations/${id}`);
  return response.data;
}

export async function createReservation(payload) {
  const response = await request("/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return response.data;
}

export async function updateReservation(id, payload) {
  const response = await request(`/reservations/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  return response.data;
}

export async function deleteReservation(id) {
  await request(`/reservations/${id}`, {
    method: "DELETE",
  });
}
