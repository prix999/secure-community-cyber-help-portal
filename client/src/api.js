const API_BASE_URL = import.meta.env.VITE_API_URL || "";

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "The request could not be completed.");
  }

  return data;
}

export async function checkBackend() {
  return apiRequest("/api/health");
}

export async function checkDatabase() {
  return apiRequest("/api/db-health");
}

export async function fetchMyIncidents() {
  const token = sessionStorage.getItem("authToken");

  if (!token) {
    throw new Error("Sign in to view your incident reports.");
  }

  const data = await apiRequest("/api/incidents/my", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return data.incidents;
}

export async function createIncidentReport(report) {
  const token = sessionStorage.getItem("authToken");

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const data = await apiRequest("/api/incidents", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      ...report,
      incidentDate: report.incidentDate || undefined,
    }),
  });

  return data.incident;
}

function authenticatedOptions(method, body) {
  const token = sessionStorage.getItem("authToken");

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  return {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  };
}

export async function fetchMyReferrals() {
  const data = await apiRequest(
    "/api/referrals/my",
    authenticatedOptions("GET"),
  );
  return data.referrals;
}

export async function createReferralRequest(request) {
  const data = await apiRequest(
    "/api/referrals",
    authenticatedOptions("POST", request),
  );
  return data.referral;
}

export async function fetchAdminIncidents() {
  const data = await apiRequest(
    "/api/incidents/admin",
    authenticatedOptions("GET"),
  );
  return data.incidents;
}

export async function updateAdminIncidentStatus(id, status) {
  const data = await apiRequest(
    `/api/incidents/${encodeURIComponent(id)}/status`,
    authenticatedOptions("PATCH", { status }),
  );
  return data.incident;
}

export async function fetchAdminReferrals() {
  const data = await apiRequest(
    "/api/referrals/admin",
    authenticatedOptions("GET"),
  );
  return data.referrals;
}

export async function updateAdminReferralStatus(id, status) {
  const data = await apiRequest(
    `/api/referrals/admin/${encodeURIComponent(id)}/status`,
    authenticatedOptions("PATCH", { status }),
  );
  return data.referral;
}