'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './find-work.module.css'

interface Job {
    _id: string;
    title: string;
    titleHindi?: string;
    company: string;
    location: { city: string; state: string };
    salary: { min: number; max: number; period: string };
    duration: string;
    category: string;
}

export default function FindWorkPage() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        location: '',
        salary: ''
    })

    useEffect(() => {
        fetchJobs();
    }, [filters]);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const queryParams = new URLSearchParams();
            if (filters.category) queryParams.append('category', filters.category);
            if (filters.location) queryParams.append('city', filters.location); // Assuming location filter matches city
            // Note: backend salary filter might need adjustment, skipping for now to keep simple

            const res = await fetch(`http://localhost:5000/api/jobs?${queryParams.toString()}`);
            const data = await res.json();

            if (data.success) {
                setJobs(data.jobs);
            }
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className="text-center">
                        <h1>Find Work | नौकरी खोजें</h1>
                        <p className={styles.subtitle}>
                            हजारों नौकरियां - अच्छी तनख्वाह, सुरक्षित काम
                        </p>
                        <p className={styles.subtitle}>
                            Thousands of jobs with good salary and safe work environment
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section">
                <div className="container">
                    {/* Quick Register CTA */}
                    <div className={styles.registerBanner}>
                        <div>
                            <h3>नया यूजर? | New User?</h3>
                            <p>Register today and get job alerts directly on your phone</p>
                        </div>
                        <Link href="/worker-registration" className="btn btn-secondary btn-lg">
                            📝 Register Now
                        </Link>
                    </div>

                    <div className={styles.contentGrid}>
                        {/* Filters Sidebar */}
                        <div className={styles.sidebar}>
                            <div className="card">
                                <h3>Filters | फिल्टर</h3>

                                <div className="form-group">
                                    <label className="form-label">Category | श्रेणी</label>
                                    <select
                                        className="form-select"
                                        value={filters.category}
                                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                    >
                                        <option value="">All Categories</option>
                                        <option value="construction">Construction | निर्माण</option>
                                        <option value="factory">Factory | फैक्ट्री</option>
                                        <option value="warehouse">Warehouse | गोदाम</option>
                                        <option value="domestic">Domestic | घरेलू</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Location | स्थान</label>
                                    <select
                                        className="form-select"
                                        value={filters.location}
                                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                                    >
                                        <option value="">All Locations</option>
                                        <option value="Delhi">Delhi</option>
                                        <option value="Mumbai">Mumbai</option>
                                        <option value="Bangalore">Bangalore</option>
                                        <option value="Pune">Pune</option>
                                        <option value="Ranchi">Ranchi</option>
                                        <option value="Gurgaon">Gurgaon/Noida</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Salary | वेतन</label>
                                    <select
                                        className="form-select"
                                        value={filters.salary}
                                        onChange={(e) => setFilters({ ...filters, salary: e.target.value })}
                                    >
                                        <option value="">Any Salary</option>
                                        <option value="daily">Daily Payment</option>
                                        <option value="weekly">Weekly Payment</option>
                                        <option value="monthly">Monthly Payment</option>
                                    </select>
                                </div>

                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    onClick={fetchJobs}
                                >
                                    Apply Filters
                                </button>
                            </div>

                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/support.png" alt="Help" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Need Help?
                                </h3>
                                <p>सहायता चाहिए?</p>
                                <a href="tel:+91XXXXXXXXXX" className="btn btn-secondary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>
                                    Call Us
                                </a>
                            </div>
                        </div>

                        {/* Job Listings */}
                        <div className={styles.jobsContainer}>
                            <div className={styles.jobsHeader}>
                                <h2>{jobs.length} Jobs Available</h2>
                                <p className="text-gray">{jobs.length} नौकरियां उपलब्ध</p>
                            </div>

                            {loading ? (
                                <div style={{ textAlign: 'center', padding: '2rem' }}>Loading jobs...</div>
                            ) : jobs.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '2rem' }}>
                                    <p>No jobs found matching your criteria.</p>
                                </div>
                            ) : (
                                <div className={styles.jobsList}>
                                    {jobs.map((job) => (
                                        <div key={job._id} className={`card ${styles.jobCard}`}>
                                            <div className={styles.jobHeader}>
                                                <div>
                                                    <h3 className={styles.jobTitle}>{job.title}</h3>
                                                    {job.titleHindi && <p className="hindi-text text-gray">{job.titleHindi}</p>}
                                                </div>
                                                <span className="badge badge-success">{job.duration}</span>
                                            </div>

                                            <div className={styles.jobDetails}>
                                                <p><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                    <Image src="/icons/factory.png" alt="Company" width={16} height={16} style={{ objectFit: 'contain' }} />
                                                    Company:
                                                </strong> {job.company}</p>
                                                <p><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                    <Image src="/icons/location-pin.png" alt="Location" width={16} height={16} style={{ objectFit: 'contain' }} />
                                                    Location:
                                                </strong> {job.location.city}, {job.location.state}</p>
                                                <p><strong style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                    <Image src="/icons/money.png" alt="Salary" width={16} height={16} style={{ objectFit: 'contain' }} />
                                                    Salary:
                                                </strong> ₹{job.salary.min} - {job.salary.max} / {job.salary.period}</p>
                                            </div>

                                            <div className={styles.jobFooter}>
                                                <Link href={`/jobs/${job._id}`} className="btn btn-primary">
                                                    Apply Now | आवेदन करें
                                                </Link>
                                                <Link href={`/jobs/${job._id}`} className="btn btn-outline">
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
