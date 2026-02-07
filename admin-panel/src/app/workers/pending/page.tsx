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
    age: number;
    category: string;
    skills: string[];
    experience: string;
    location: { city: string; state: string };
    status: string;
}

export default function PendingWorkersPage() {
    const router = useRouter();
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated() || !isAdmin()) {
            router.push('/login');
            return;
        }

        loadPendingWorkers();
    }, []);

    const loadPendingWorkers = async () => {
        try {
            const response = await api.getPendingWorkers();
            if (response.success) {
                setWorkers(response.workers);
            }
        } catch (error) {
            console.error('Error loading workers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id: string) => {
        if (!confirm('Are you sure you want to approve this worker?')) return;

        try {
            const response = await api.approveWorker(id);
            if (response.success) {
                alert('Worker approved successfully!');
                loadPendingWorkers();
            }
        } catch (error) {
            alert('Error approving worker');
        }
    };

    const handleReject = async (id: string) => {
        if (!confirm('Are you sure you want to reject this worker?')) return;

        try {
            const response = await api.rejectWorker(id);
            if (response.success) {
                alert('Worker rejected');
                loadPendingWorkers();
            }
        } catch (error) {
            alert('Error rejecting worker');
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
                    <h1>Pending Worker Approvals</h1>
                    <p>{workers.length} workers awaiting approval</p>
                </div>

                {workers.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">✅</div>
                        <h3>No pending approvals</h3>
                        <p>All workers have been reviewed</p>
                    </div>
                ) : (
                    <div className="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Category</th>
                                    <th>Location</th>
                                    <th>Experience</th>
                                    <th>Skills</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workers.map((worker) => (
                                    <tr key={worker._id}>
                                        <td>
                                            <strong>{worker.fullName}</strong>
                                            <div style={{ fontSize: '12px', color: '#718096' }}>
                                                Age: {worker.age}
                                            </div>
                                        </td>
                                        <td>{worker.phone}</td>
                                        <td>
                                            <span className="badge badge-info">{worker.category}</span>
                                        </td>
                                        <td>{worker.location.city}, {worker.location.state}</td>
                                        <td>{worker.experience}</td>
                                        <td>
                                            <div style={{ fontSize: '12px' }}>
                                                {worker.skills.join(', ')}
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button
                                                    onClick={() => handleApprove(worker._id)}
                                                    className="btn btn-success"
                                                    style={{ padding: '6px 12px', fontSize: '12px' }}
                                                >
                                                    ✓ Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(worker._id)}
                                                    className="btn btn-danger"
                                                    style={{ padding: '6px 12px', fontSize: '12px' }}
                                                >
                                                    ✗ Reject
                                                </button>
                                            </div>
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
