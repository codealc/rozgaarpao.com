'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { api } from '@/lib/api';
import { isAuthenticated, isAdmin } from '@/lib/auth';

interface Worker {
    _id: string;
    fullName: string;
    phone: string;
    category: string;
    skills: string[];
    experience: string;
    location: { city: string; state: string };
    status: string;
    rating: number;
    totalJobs: number;
}

export default function WorkersPage() {
    const router = useRouter();
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ status: 'approved', category: '', city: '' });

    useEffect(() => {
        if (!isAuthenticated() || !isAdmin()) {
            router.push('/login');
            return;
        }

        loadWorkers();
    }, [filter]);

    const loadWorkers = async () => {
        setLoading(true);
        try {
            const response = await api.getAllWorkers(filter);
            if (response.success) {
                setWorkers(response.workers);
            }
        } catch (error) {
            console.error('Error loading workers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this worker? This cannot be undone.')) return;

        try {
            const response = await api.deleteWorker(id);
            if (response.success) {
                alert('Worker deleted successfully');
                loadWorkers();
            }
        } catch (error) {
            alert('Error deleting worker');
        }
    };

    if (loading) {
        return (
            <div className="admin-layout">
                <AdminSidebar />
                <main className="admin-content">
                    <div className="loading">
                        <div className="spinner"></div>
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
                    <h1>Workers Management</h1>
                    <p>{workers.length} workers found</p>
                </div>

                <div className="data-table" style={{ marginBottom: '24px' }}>
                    <div className="table-header">
                        <h2>Filters</h2>
                    </div>
                    <div style={{ padding: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <select
                            value={filter.status}
                            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                        >
                            <option value="">All Status</option>
                            <option value="approved">Approved</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Rejected</option>
                        </select>

                        <select
                            value={filter.category}
                            onChange={(e) => setFilter({ ...filter, category: e.target.value })}
                            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                        >
                            <option value="">All Categories</option>
                            <option value="construction">Construction</option>
                            <option value="factory">Factory</option>
                            <option value="warehouse">Warehouse</option>
                            <option value="domestic">Domestic</option>
                        </select>

                        <button onClick={loadWorkers} className="btn btn-secondary">
                            🔄 Refresh
                        </button>
                    </div>
                </div>

                {workers.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">👷</div>
                        <h3>No workers found</h3>
                        <p>Try adjusting your filters</p>
                    </div>
                ) : (
                    <div className="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Location</th>
                                    <th>Experience</th>
                                    <th>Status</th>
                                    <th>Rating</th>
                                    <th>Jobs</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workers.map((worker) => (
                                    <tr key={worker._id}>
                                        <td>
                                            <strong>{worker.fullName}</strong>
                                            <div style={{ fontSize: '12px', color: '#718096' }}>
                                                {worker.phone}
                                            </div>
                                        </td>
                                        <td>
                                            <span className="badge badge-info">{worker.category}</span>
                                        </td>
                                        <td>{worker.location.city}, {worker.location.state}</td>
                                        <td>{worker.experience}</td>
                                        <td>
                                            <span className={`badge badge-${worker.status === 'approved' ? 'success' :
                                                    worker.status === 'pending' ? 'warning' : 'danger'
                                                }`}>
                                                {worker.status}
                                            </span>
                                        </td>
                                        <td>⭐ {worker.rating.toFixed(1)}</td>
                                        <td>{worker.totalJobs}</td>
                                        <td>
                                            <button
                                                onClick={() => handleDelete(worker._id)}
                                                className="btn btn-danger"
                                                style={{ padding: '6px 12px', fontSize: '12px' }}
                                            >
                                                🗑️ Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
}
