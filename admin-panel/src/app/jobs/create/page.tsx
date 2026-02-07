'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { api } from '@/lib/api';
import { isAuthenticated, isAdmin } from '@/lib/auth';

export default function CreateJobPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        titleHindi: '',
        company: '',
        city: '',
        state: '',
        category: 'construction',
        skillLevel: 'unskilled',
        skillsRequired: '',
        salaryMin: '',
        salaryMax: '',
        salaryPeriod: 'monthly',
        workersNeeded: 1,
        duration: 'long-term',
        description: '',
        requirements: ''
    });

    const categories = ['construction', 'factory', 'warehouse', 'domestic', 'driver', 'security', 'other'];
    const skillLevels = ['unskilled', 'semi-skilled', 'skilled', 'highly-skilled'];
    const salaryPeriods = ['daily', 'weekly', 'monthly'];
    const durations = ['daily', 'weekly', 'monthly', 'long-term', 'project-based'];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const jobData = {
                title: formData.title,
                titleHindi: formData.titleHindi,
                company: formData.company,
                location: {
                    city: formData.city,
                    state: formData.state
                },
                category: formData.category,
                skillLevel: formData.skillLevel,
                skillsRequired: formData.skillsRequired.split(',').map(s => s.trim()).filter(Boolean),
                salary: {
                    min: Number(formData.salaryMin),
                    max: Number(formData.salaryMax),
                    period: formData.salaryPeriod
                },
                workersNeeded: Number(formData.workersNeeded),
                duration: formData.duration,
                description: formData.description,
                requirements: formData.requirements
            };

            const response = await api.createJob(jobData);

            if (response.success) {
                alert('Job created successfully');
                router.push('/jobs');
            } else {
                alert('Error creating job: ' + response.message);
            }
        } catch (error: any) {
            console.error('Error:', error);
            alert('Failed to create job');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="admin-content">
                <div className="page-header">
                    <h1>Post New Job</h1>
                </div>

                <div className="card">
                    <form onSubmit={handleSubmit} className="job-form">
                        <div className="form-group">
                            <label>Job Title (English)</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                className="form-control"
                            />
                        </div>

                        <div className="form-group">
                            <label>Job Title (Hindi) - Optional</label>
                            <input
                                type="text"
                                name="titleHindi"
                                value={formData.titleHindi}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div>

                        <div className="form-group">
                            <label>Company Name</label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                required
                                className="form-control"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group half">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                    className="form-control"
                                />
                            </div>
                            <div className="form-group half">
                                <label>State</label>
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    required
                                    className="form-control"
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group half">
                                <label>Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="form-control"
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="form-group half">
                                <label>Skill Level</label>
                                <select
                                    name="skillLevel"
                                    value={formData.skillLevel}
                                    onChange={handleChange}
                                    className="form-control"
                                >
                                    {skillLevels.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Skills Required (comma separated)</label>
                            <input
                                type="text"
                                name="skillsRequired"
                                value={formData.skillsRequired}
                                onChange={handleChange}
                                placeholder="e.g. Driving, Cooking, heavy lifting"
                                required
                                className="form-control"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group third">
                                <label>Min Salary</label>
                                <input
                                    type="number"
                                    name="salaryMin"
                                    value={formData.salaryMin}
                                    onChange={handleChange}
                                    required
                                    className="form-control"
                                />
                            </div>
                            <div className="form-group third">
                                <label>Max Salary</label>
                                <input
                                    type="number"
                                    name="salaryMax"
                                    value={formData.salaryMax}
                                    onChange={handleChange}
                                    required
                                    className="form-control"
                                />
                            </div>
                            <div className="form-group third">
                                <label>Period</label>
                                <select
                                    name="salaryPeriod"
                                    value={formData.salaryPeriod}
                                    onChange={handleChange}
                                    className="form-control"
                                >
                                    {salaryPeriods.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group half">
                                <label>Workers Needed</label>
                                <input
                                    type="number"
                                    name="workersNeeded"
                                    value={formData.workersNeeded}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                    className="form-control"
                                />
                            </div>
                            <div className="form-group half">
                                <label>Duration</label>
                                <select
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    className="form-control"
                                >
                                    {durations.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows={4}
                                className="form-control"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label>Requirements</label>
                            <textarea
                                name="requirements"
                                value={formData.requirements}
                                onChange={handleChange}
                                rows={3}
                                className="form-control"
                            ></textarea>
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="btn btn-secondary"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Posting...' : 'Post Job'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <style jsx>{`
                .card {
                    background: white;
                    padding: 2rem;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    max-width: 800px;
                }
                .form-group {
                    margin-bottom: 1.5rem;
                }
                .form-row {
                    display: flex;
                    gap: 1rem;
                    margin-bottom: 1.5rem;
                }
                .half { flex: 1; }
                .third { flex: 1; }
                label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 500;
                    color: #4a5568;
                }
                .form-control {
                    width: 100%;
                    padding: 0.75rem;
                    border: 1px solid #e2e8f0;
                    border-radius: 6px;
                    font-size: 1rem;
                }
                .form-actions {
                    display: flex;
                    gap: 1rem;
                    justify-content: flex-end;
                    margin-top: 2rem;
                }
                .btn {
                    padding: 0.75rem 1.5rem;
                    border-radius: 6px;
                    font-weight: 600;
                    cursor: pointer;
                    border: none;
                }
                .btn-primary {
                    background: #3182ce;
                    color: white;
                }
                .btn-secondary {
                    background: #cbd5e0;
                    color: #2d3748;
                }
                .btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
            `}</style>
        </div>
    );
}
