import Link from 'next/link'
import Image from 'next/image'
import styles from './style.module.css'

export default function OnDemandPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero} style={{ background: "linear-gradient(rgba(0, 82, 163, 0.85), rgba(0, 61, 122, 0.9)), url('/images/hero-bg.png') center/cover" }}>
                <div className="container">
                    <h1>Instant On-Demand Workers</h1>
                    <p className={styles.subtitle}>
                        Need urgent help? Get workers for short-term tasks within hours.
                        Loading, unloading, cleaning, or event setup - we have you covered.
                    </p>
                </div>
            </section>

            {/* How It Works for Instant */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">How Instant Booking Works</h2>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <Image src="/icons/phone-call.png" alt="Call Us" width={64} height={64} className={styles.icon} />
                            <h3>1. Call or App</h3>
                            <p>Call our hotline or use the app to request workers immediately.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/target.png" alt="Dispatched" width={64} height={64} className={styles.icon} />
                            <h3>2. Dispatched</h3>
                            <p>Nearest available verified workers are dispatched to your location.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/verified.png" alt="Pay" width={64} height={64} className={styles.icon} />
                            <h3>3. Pay on Completion</h3>
                            <p>Pay fixed hourly or daily rates after the work is done.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Common Tasks */}
            <section className="section" style={{ background: 'var(--color-gray-50)' }}>
                <div className="container">
                    <h2 className="text-center">Common Instant Tasks</h2>
                    <p className="text-center text-gray" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        Short-term labor for immediate needs
                    </p>

                    <div className={styles.roleList}>
                        <RoleCard title="Loading/Unloading" rate="Starting ₹500/day" />
                        <RoleCard title="Home Cleaning" rate="Hourly Rates" />
                        <RoleCard title="Event Setup" rate="Daily Rates" />
                        <RoleCard title="Construction Help" rate="Daily Rates" />
                        <RoleCard title="Gardening/Yard Work" rate="Quote Based" />
                        <RoleCard title="Office Moving" rate="Quote Based" />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2>Need Someone Right Now?</h2>
                    <p className="subtitle" style={{ color: 'var(--color-gray-700)', marginBottom: 'var(--spacing-lg)' }}>
                        Don't wait. Call our instant hotline.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href="tel:+91XXXXXXXXXX" className="btn btn-primary btn-lg">
                            📞 Call Now
                        </Link>
                        <Link href="/find-workers" className="btn btn-outline btn-lg">
                            Book Online
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

function RoleCard({ title, rate }: { title: string, rate: string }) {
    return (
        <div className={styles.roleCard}>
            <h3>{title}</h3>
            <span className="badge badge-warning" style={{ fontSize: '0.8rem' }}>
                {rate}
            </span>
        </div>
    )
}
