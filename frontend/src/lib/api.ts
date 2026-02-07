const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "https://rozgaarpao-com.onrender.com/api";

// ---------- OTP ----------
export const sendOtp = async (phone: string) => {
  const response = await fetch(`${API_URL}/auth/send-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to send OTP");
  }
  return data;
};
// ---------- Jobs (✅ FIX ADDED HERE) ----------
export const getAllJobs = async (filters?: Record<string, any>) => {
  const params = new URLSearchParams(filters || {});
  const response = await fetch(`${API_URL}/jobs?${params}`);

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch jobs");
  }

  // 🔥 THIS IS THE FIX
  return data.jobs; // <-- always return ARRAY
};


export const verifyOtp = async (
  phone: string,
  otp: string,
  name: string,
  role: string = "worker"
) => {
  const response = await fetch(`${API_URL}/auth/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, otp, name, role }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to verify OTP");
  }
  return data;
};

// ---------- Worker ----------
export const registerWorker = async (
  token: string,
  workerData: Record<string, any>
) => {
  const response = await fetch(`${API_URL}/workers/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(workerData),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to register worker");
  }
  return data;
};
