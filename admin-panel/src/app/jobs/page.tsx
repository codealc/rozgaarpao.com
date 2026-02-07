'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AdminSidebar from '@/components/AdminSidebar';
import { api } from '@/lib/api';
import { isAuthenticated, isAdmin } from '@/lib/auth';

interface Job {
    _id: string;
    title: string;
    titleHindi?: string;
    company: string;
    location: { city: string; state: string };
    category: string;
    salary: { min: number; max: number; period: string };
    workersNeeded: number;
    status: string;
    applicants: any[];
    createdAt: string;
}

export default function JobsPage() {
    const router = useRouter();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated() || !isAdmin()) {
            router.push('/login');
            return;
        }

        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            const response = await api.getAllJobs({});
            if (response.success) {
                setJobs(response.jobs);
            }
        } catch (error) {
            console.error('Error loading jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this job?')) return;

        try {
            const response = await api.deleteJob(id);
            if (response.success) {
                alert('Job deleted successfully');
                loadJobs();
            }
        } catch (error) {
            alert('Error deleting job');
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
                <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Jobs Management</h1>
                        <p>{jobs.length} jobs posted</p>
                    </div>
                    <Link href="/jobs/create" className="btn btn-primary">
                        + Post New Job
                    </Link>
                </div>

                {jobs.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">💼</div>
                        <h3>No jobs found</h3>
                        <p>No jobs have been posted yet</p>
                    </div>
                ) : (
                    <div className="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Job Title</th>
                                    <th>Company</th>
                                    <th>Location</th>
                                    <th>Category</th>
                                    <th>Salary</th>
                                    <th>Workers Needed</th>
                                    <th>Applicants</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {jobs.map((job) => (
                                    <tr key={job._id}>
                                        <td>
                                            <strong>{job.title}</strong>
                                            {job.titleHindi && (
                                                <div style={{ fontSize: '12px', color: '#718096' }}>
                                                    {job.titleHindi}
                                                </div>
                                            )}
                                        </td>
                                        <td>{job.company}</td>
                                        <td>{job.location.city}, {job.location.state}</td>
                                        <td>
                                            <span className="badge badge-info">{job.category}</span>
                                        </td>
                                        <td>
                                            ₹{job.salary.min}-{job.salary.max}
                                            <div style={{ fontSize: '11px', color: '#a0aec0' }}>
                                                /{job.salary.period}
                                            </div>
                                        </td>
                                        <td>{job.workersNeeded}</td>
                                        <td>
                                            <strong>{job.applicants?.length || 0}</strong> applied
                                        </td>
                                        <td>
                                            <span className={`badge badge-${job.status === 'open' ? 'success' :
                                                job.status === 'filled' ? 'info' : 'danger'
                                                }`}>
                                                {job.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                onClick={() => handleDelete(job._id)}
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
