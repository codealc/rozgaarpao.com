'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import styles from './style.module.css'

interface Job {
    _id: string;
    title: string;
    titleHindi?: string;
    company: string;
    location: { city: string; state: string };
    salary: { min: number; max: number; period: string };
    duration: string;
    category: string;
    description: string;
    requirements?: string;
    skillsRequired: string[];
    skillLevel: string;
    workersNeeded: number;
    status: string;
    createdAt: string;
}

export default function JobDetailsPage() {
    const params = useParams();
    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (params.id) {
            fetchJob();
        }
    }, [params.id]);

    const fetchJob = async () => {
        try {
            setLoading(true);
            const res = await fetch(`http://localhost:5000/api/jobs/${params.id}`);
            const data = await res.json();

            if (data.success) {
                setJob(data.job);
            } else {
                setError('Job not found');
            }
        } catch (err) {
            console.error('Error fetching job:', err);
            setError('Failed to load job details');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className={styles.page}>
                <div className={styles.loading}>Loading job details...</div>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className={styles.page}>
                <div className={styles.error}>
                    <h2>Job Not Found</h2>
                    <p>{error || 'The job you are looking for does not exist.'}</p>
                    <Link href="/find-work" className="btn btn-primary">
                        Browse All Jobs
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <Link href="/find-work" className={styles.backLink}>
                        ← Back to Jobs
                    </Link>
                    <h1>{job.title}</h1>
                    {job.titleHindi && <p className={styles.hindiTitle}>{job.titleHindi}</p>}
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className={styles.contentGrid}>
                        <div className={styles.mainContent}>
                            <div className="card">
                                <div className={styles.jobMeta}>
                                    <span className="badge badge-success">{job.status}</span>
                                    <span className="badge badge-info">{job.category}</span>
                                    <span className="badge badge-warning">{job.skillLevel}</span>
                                </div>

                                <div className={styles.detailsGrid}>
                                    <div className={styles.detailItem}>
                                        <Image src="/icons/factory.png" alt="Company" width={24} height={24} />
                                        <div>
                                            <label>Company</label>
                                            <p>{job.company}</p>
                                        </div>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <Image src="/icons/location-pin.png" alt="Location" width={24} height={24} />
                                        <div>
                                            <label>Location</label>
                                            <p>{job.location.city}, {job.location.state}</p>
                                        </div>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <Image src="/icons/money.png" alt="Salary" width={24} height={24} />
                                        <div>
                                            <label>Salary</label>
                                            <p>₹{job.salary.min} - ₹{job.salary.max} / {job.salary.period}</p>
                                        </div>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <Image src="/icons/workers.png" alt="Workers" width={24} height={24} />
                                        <div>
                                            <label>Workers Needed</label>
                                            <p>{job.workersNeeded}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.section}>
                                    <h3>Job Description</h3>
                                    <p>{job.description}</p>
                                </div>

                                {job.requirements && (
                                    <div className={styles.section}>
                                        <h3>Requirements</h3>
                                        <p>{job.requirements}</p>
                                    </div>
                                )}

                                {job.skillsRequired && job.skillsRequired.length > 0 && (
                                    <div className={styles.section}>
                                        <h3>Skills Required</h3>
                                        <div className={styles.skillsList}>
                                            {job.skillsRequired.map((skill, index) => (
                                                <span key={index} className={styles.skillTag}>{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className={styles.sidebar}>
                            <div className="card">
                                <h3>Apply for this Job</h3>
                                <p>Interested in this opportunity? Register or login to apply.</p>
                                <Link href="/worker-registration" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                    Register & Apply
                                </Link>
                                <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
                                    Already registered? Call us to apply.
                                </p>
                                <a href="tel:+91XXXXXXXXXX" className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }}>
                                    📞 Call to Apply
                                </a>
                            </div>

                            <div className="card">
                                <h3>Share this Job</h3>
                                <p>Know someone who might be interested?</p>
                                <a
                                    href={`https://wa.me/?text=Check out this job: ${job.title} at ${job.company} - ${typeof window !== 'undefined' ? window.location.href : ''}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-success"
                                    style={{ width: '100%', marginTop: '1rem' }}
                                >
                                    Share on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
