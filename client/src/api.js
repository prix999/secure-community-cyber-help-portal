const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export async function checkBackend() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return response.json();
}

export async function checkDatabase() {
  const response = await fetch(`${API_BASE_URL}/api/db-health`);

  if (!response.ok) {
    throw new Error("Database connection failed");
  }

  return response.json();
}