'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import StatsCard from '@/components/StatsCard';
import { api } from '@/lib/api';
import { isAuthenticated, isAdmin } from '@/lib/auth';

interface DashboardStats {
    workers: { total: number; pending: number; approved: number };
    jobs: { total: number; open: number };
    requests: { total: number; pending: number };
    users: { total: number; clients: number };
}

export default function Dashboard() {
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated() || !isAdmin()) {
            router.push('/login');
            return;
        }

        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const response = await api.getDashboard();
            if (response.success) {
                setStats(response.stats);
            }
        } catch (error) {
            console.error('Error loading dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-layout">
                <AdminSidebar />
                <main className="admin-content">
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Loading dashboard...</p>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="admin-content">
                <div className="page-header">
                    <h1>Dashboard</h1>
                    <p>Welcome to RozgaarPao Admin Panel</p>
                </div>

                <div className="stats-grid">
                    <StatsCard
                        title="Total Workers"
                        value={stats?.workers.total || 0}
                        label={`${stats?.workers.approved || 0} approved`}
                    />
                    <StatsCard
                        title="Pending Approvals"
                        value={stats?.workers.pending || 0}
                        label="Workers awaiting approval"
                        variant="warning"
                    />
                    <StatsCard
                        title="Active Jobs"
                        value={stats?.jobs.open || 0}
                        label={`${stats?.jobs.total || 0} total jobs`}
                        variant="success"
                    />
                    <StatsCard
                        title="Pending Requests"
                        value={stats?.requests.pending || 0}
                        label={`${stats?.requests.total || 0} total requests`}
                        variant="danger"
                    />
                    <StatsCard
                        title="Total Users"
                        value={stats?.users.total || 0}
                        label={`${stats?.users.clients || 0} clients`}
                    />
                    <StatsCard
                        title="Total Jobs"
                        value={stats?.jobs.total || 0}
                        label="All time"
                    />
                </div>

                <div className="data-table">
                    <div className="table-header">
                        <h2>Quick Actions</h2>
                    </div>
                    <div style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            <button
                                className="btn btn-primary"
                                onClick={() => router.push('/workers/pending')}
                            >
                                ⏳ Review Pending Workers
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={() => router.push('/requests')}
                            >
                                📋 Manage Requests
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => router.push('/workers')}
                            >
                                👷 View All Workers
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => router.push('/jobs')}
                            >
                                💼 View All Jobs
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
