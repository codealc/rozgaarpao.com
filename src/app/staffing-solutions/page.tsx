import Link from 'next/link'
import Image from 'next/image'
import styles from './style.module.css'

export default function StaffingSolutionsPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero} style={{ background: "linear-gradient(rgba(0, 82, 163, 0.85), rgba(0, 61, 122, 0.9)), url('/images/hero-bg.png') center/cover" }}>
                <div className="container">
                    <h1>Custom Staffing Solutions</h1>
                    <p className={styles.subtitle}>
                        Flexible and scalable staffing for businesses of all sizes.
                        From startups to large corporations, we tailor our services to your needs.
                    </p>
                </div>
            </section>

            {/* Solutions */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Our Solutions</h2>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <Image src="/icons/chart.png" alt="Temporary Staffing" width={64} height={64} className={styles.icon} />
                            <h3>Temporary Staffing</h3>
                            <p>Fill short-term gaps during peak seasons or employee leaves.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/briefcase.png" alt="Permanent Hiring" width={64} height={64} className={styles.icon} />
                            <h3>Permanent Hiring</h3>
                            <p>Find full-time employees for long-term roles and leadership positions.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/target.png" alt="Contract Staffing" width={64} height={64} className={styles.icon} />
                            <h3>Contract Staffing</h3>
                            <p>Hire specialized talent for specific projects or durations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Industries */}
            <section className="section" style={{ background: 'var(--color-gray-50)' }}>
                <div className="container">
                    <h2 className="text-center">Industries We Serve</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                        <div className={styles.featureCard}>
                            <h3>Construction</h3>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Manufacturing</h3>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Logistics</h3>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Retail</h3>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Hospitality</h3>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Events</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2>Get a Custom Staffing Plan</h2>
                    <p className="subtitle" style={{ color: 'var(--color-gray-700)', marginBottom: 'var(--spacing-lg)' }}>
                        Discuss your requirements with our staffing experts.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            Request Consultation
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
