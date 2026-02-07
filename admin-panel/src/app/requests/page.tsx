'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { api } from '@/lib/api';
import { isAuthenticated, isAdmin } from '@/lib/auth';

interface Request {
    _id: string;
    companyName: string;
    contactPerson: string;
    phone: string;
    location: string;
    workerType: string;
    skillLevel: string;
    quantity: number;
    duration: string;
    status: string;
    assignedWorkers: any[];
    createdAt: string;
}

export default function RequestsPage() {
    const router = useRouter();
    const [requests, setRequests] = useState<Request[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated() || !isAdmin()) {
            router.push('/login');
            return;
        }

        loadRequests();
    }, []);

    const loadRequests = async () => {
        try {
            const response = await api.getAllRequests({});
            if (response.success) {
                setRequests(response.requests);
            }
        } catch (error) {
            console.error('Error loading requests:', error);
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
                    <h1>Worker Requests</h1>
                    <p>{requests.length} client requests</p>
                </div>

                {requests.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📋</div>
                        <h3>No requests found</h3>
                        <p>No worker requests have been submitted yet</p>
                    </div>
                ) : (
                    <div className="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Contact</th>
                                    <th>Location</th>
                                    <th>Worker Type</th>
                                    <th>Skill Level</th>
                                    <th>Quantity</th>
                                    <th>Duration</th>
                                    <th>Assigned</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map((request) => (
                                    <tr key={request._id}>
                                        <td>
                                            <strong>{request.companyName}</strong>
                                            <div style={{ fontSize: '12px', color: '#718096' }}>
                                                {request.contactPerson}
                                            </div>
                                        </td>
                                        <td>{request.phone}</td>
                                        <td>{request.location}</td>
                                        <td>
                                            <span className="badge badge-info">{request.workerType}</span>
                                        </td>
                                        <td>{request.skillLevel}</td>
                                        <td><strong>{request.quantity}</strong> workers</td>
                                        <td>{request.duration}</td>
                                        <td>
                                            {request.assignedWorkers?.length || 0} / {request.quantity}
                                        </td>
                                        <td>
                                            <span className={`badge badge-${request.status === 'pending' ? 'warning' :
                                                    request.status === 'processing' ? 'info' : 'success'
                                                }`}>
                                                {request.status}
                                            </span>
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
