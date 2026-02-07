'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { api } from '@/lib/api';
import { isAuthenticated, isAdmin } from '@/lib/auth';

interface User {
    _id: string;
    name: string;
    phone: string;
    email?: string;
    role: string;
    isVerified: boolean;
    isActive: boolean;
    createdAt: string;
}

export default function UsersPage() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ role: '' });

    useEffect(() => {
        if (!isAuthenticated() || !isAdmin()) {
            router.push('/login');
            return;
        }

        loadUsers();
    }, [filter]);

    const loadUsers = async () => {
        setLoading(true);
        try {
            const response = await api.getAllUsers(filter);
            if (response.success) {
                setUsers(response.users);
            }
        } catch (error) {
            console.error('Error loading users:', error);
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
                    <h1>Users Management</h1>
                    <p>{users.length} users registered</p>
                </div>

                <div className="data-table" style={{ marginBottom: '24px' }}>
                    <div className="table-header">
                        <h2>Filters</h2>
                    </div>
                    <div style={{ padding: '20px', display: 'flex', gap: '12px' }}>
                        <select
                            value={filter.role}
                            onChange={(e) => setFilter({ role: e.target.value })}
                            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                        >
                            <option value="">All Roles</option>
                            <option value="admin">Admin</option>
                            <option value="client">Client</option>
                            <option value="worker">Worker</option>
                        </select>

                        <button onClick={loadUsers} className="btn btn-secondary">
                            🔄 Refresh
                        </button>
                    </div>
                </div>

                {users.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">👥</div>
                        <h3>No users found</h3>
                    </div>
                ) : (
                    <div className="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Registered</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user._id}>
                                        <td><strong>{user.name}</strong></td>
                                        <td>{user.phone}</td>
                                        <td>{user.email || '-'}</td>
                                        <td>
                                            <span className={`badge badge-${user.role === 'admin' ? 'danger' :
                                                    user.role === 'client' ? 'info' : 'success'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <div>
                                                {user.isVerified && <span className="badge badge-success" style={{ marginRight: '4px' }}>✓ Verified</span>}
                                                {user.isActive ? (
                                                    <span className="badge badge-success">Active</span>
                                                ) : (
                                                    <span className="badge badge-danger">Inactive</span>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            {new Date(user.createdAt).toLocaleDateString()}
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
