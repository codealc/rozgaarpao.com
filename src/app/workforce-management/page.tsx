import Link from 'next/link'
import Image from 'next/image'
import styles from './style.module.css'

export default function WorkforceManagementPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero} style={{ background: "linear-gradient(rgba(0, 82, 163, 0.85), rgba(0, 61, 122, 0.9)), url('/images/hero-bg.png') center/cover" }}>
                <div className="container">
                    <h1>End-to-End Workforce Management</h1>
                    <p className={styles.subtitle}>
                        We handle the complexities of recruiting, onboarding, payroll, and compliance so you can focus on your business.
                    </p>
                </div>
            </section>

            {/* Features */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Our Management Services</h2>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <Image src="/icons/chart.png" alt="Recruitment" width={64} height={64} className={styles.icon} />
                            <h3>Sourcing & Verification</h3>
                            <p>We filter thousands of candidates to find the best match and verify their backgrounds.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/briefcase.png" alt="Onboarding" width={64} height={64} className={styles.icon} />
                            <h3>Onboarding & Training</h3>
                            <p>We ensure workers are job-ready and briefed on your company policies.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/target.png" alt="Payroll" width={64} height={64} className={styles.icon} />
                            <h3>Payroll & Compliance</h3>
                            <p>Automated payroll processing, PF/ESI deductions, and legal compliance handling.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2>Simplify Your HR Operations</h2>
                    <p className="subtitle" style={{ color: 'var(--color-gray-700)', marginBottom: 'var(--spacing-lg)' }}>
                        Partner with us for complete workforce outsourcing.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            Contact Consultanct
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
