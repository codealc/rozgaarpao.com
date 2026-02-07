const API_URL = "https://rozgaarpao-com.onrender.com/api";

class ApiClient {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("admin_token");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  // Auth
  async login(phone: string, password: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, password }),
    });
    return res.json();
  }

  // Dashboard
  async getDashboard() {
    const res = await fetch(`${API_URL}/admin/dashboard`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  }

  // Workers
  async getPendingWorkers() {
    const res = await fetch(`${API_URL}/admin/workers/pending`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  }

  async getAllWorkers(filters?: any) {
    const params = new URLSearchParams(filters || {});
    const res = await fetch(`${API_URL}/workers?${params}`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  }

  async getWorker(id: string) {
    const res = await fetch(`${API_URL}/workers/${id}`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  }

  async approveWorker(id: string) {
    const res = await fetch(`${API_URL}/admin/workers/${id}/approve`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
    });
    return res.json();
  }

  async rejectWorker(id: string) {
    const res = await fetch(`${API_URL}/admin/workers/${id}/reject`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
    });
    return res.js
