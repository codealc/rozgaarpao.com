import Link from 'next/link'
import Image from 'next/image'
import styles from './construction-staffing.module.css'

export default function ConstructionStaffingPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Construction Staffing Solutions</h1>
                    <p className={styles.subtitle}>
                        Reliable skilled and unskilled labor for your construction projects.
                        From residential builds to large infrastructure projects, we provide verified workforce.
                    </p>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Why Choose Us for Construction?</h2>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <Image src="/icons/verified.png" alt="Verified" width={64} height={64} className={styles.icon} />
                            <h3>Verified Workers</h3>
                            <p>Every worker undergoes strict background checks and skill verification.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/target.png" alt="Speed" width={64} height={64} className={styles.icon} />
                            <h3>Quick Deployment</h3>
                            <p>Get workers on your site within 24-48 hours of your request.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/support.png" alt="Support" width={64} height={64} className={styles.icon} />
                            <h3>On-Site Support</h3>
                            <p>We help manage attendance and replacements if needed.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles We Provide */}
            <section className="section" style={{ background: 'var(--color-gray-50)' }}>
                <div className="container">
                    <h2 className="text-center">Workers We Provide</h2>
                    <p className="text-center text-gray" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        Skilled and unskilled labor for every stage of construction
                    </p>

                    <div className={styles.roleList}>
                        <RoleCard title="Masons (Mistri)" type="Skilled" />
                        <RoleCard title="Laborers (Helpers)" type="Unskilled" />
                        <RoleCard title="Electricians" type="Skilled" />
                        <RoleCard title="Plumbers" type="Skilled" />
                        <RoleCard title="Carpenters" type="Skilled" />
                        <RoleCard title="Painters" type="Skilled" />
                        <RoleCard title="Welders" type="Skilled" />
                        <RoleCard title="Tile Setters" type="Skilled" />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2>Ready to Hire?</h2>
                    <p className="subtitle" style={{ color: 'var(--color-gray-700)', marginBottom: 'var(--spacing-lg)' }}>
                        Tell us your requirements and get a quote today.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href="/find-workers" className="btn btn-primary btn-lg">
                            Request Workers
                        </Link>
                        <Link href="/contact" className="btn btn-outline btn-lg">
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

function RoleCard({ title, type }: { title: string, type: string }) {
    return (
        <div className={styles.roleCard}>
            <h3>{title}</h3>
            <span className={`badge ${type === 'Skilled' ? 'badge-success' : 'badge-warning'}`}>
                {type}
            </span>
        </div>
    )
}
