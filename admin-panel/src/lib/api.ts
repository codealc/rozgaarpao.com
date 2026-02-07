const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class ApiClient {
    private getAuthHeaders(): HeadersInit {
        const token = localStorage.getItem('admin_token');
        return {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` })
        };
    }

    // Auth
    async login(phone: string, password: string) {
        const res = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, password })
        });
        return res.json();
    }

    // Dashboard
    async getDashboard() {
        const res = await fetch(`${API_URL}/api/admin/dashboard`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    // Workers
    async getPendingWorkers() {
        const res = await fetch(`${API_URL}/api/admin/workers/pending`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async getAllWorkers(filters?: any) {
        const params = new URLSearchParams(filters || {});
        const res = await fetch(`${API_URL}/api/workers?${params}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async getWorker(id: string) {
        const res = await fetch(`${API_URL}/api/workers/${id}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async approveWorker(id: string) {
        const res = await fetch(`${API_URL}/api/admin/workers/${id}/approve`, {
            method: 'PUT',
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async rejectWorker(id: string) {
        const res = await fetch(`${API_URL}/api/admin/workers/${id}/reject`, {
            method: 'PUT',
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async deleteWorker(id: string) {
        const res = await fetch(`${API_URL}/api/workers/${id}`, {
            method: 'DELETE',
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    // Jobs
    async getAllJobs(filters?: any) {
        const params = new URLSearchParams(filters || {});
        const res = await fetch(`${API_URL}/api/jobs?${params}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async getJob(id: string) {
        const res = await fetch(`${API_URL}/api/jobs/${id}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async deleteJob(id: string) {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`${API_URL}/api/jobs/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
        return res.json();
    }

    async createJob(jobData: any) {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`${API_URL}/api/jobs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(jobData)
        });
        return res.json();
    }

    // Requests
    async getAllRequests(filters?: any) {
        const params = new URLSearchParams(filters || {});
        const res = await fetch(`${API_URL}/api/admin/requests?${params}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async getRequest(id: string) {
        const res = await fetch(`${API_URL}/api/clients/requests/${id}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }

    async assignWorkers(requestId: string, workerIds: string[]) {
        const res = await fetch(`${API_URL}/api/admin/requests/${requestId}/assign`, {
            method: 'PUT',
            headers: this.getAuthHeaders(),
            body: JSON.stringify({ workerIds })
        });
        return res.json();
    }

    // Users
    async getAllUsers(filters?: any) {
        const params = new URLSearchParams(filters || {});
        const res = await fetch(`${API_URL}/api/admin/users?${params}`, {
            headers: this.getAuthHeaders()
        });
        return res.json();
    }
}

export const api = new ApiClient();
