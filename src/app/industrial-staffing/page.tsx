import Link from 'next/link'
import Image from 'next/image'
import styles from './style.module.css'

export default function IndustrialStaffingPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero} style={{
                background: "linear-gradient(rgba(0, 82, 163, 0.85), rgba(0, 61, 122, 0.9)), url('/images/hero-bg.png') center/cover"
            }}>
                <div className="container">
                    <h1>Industrial & Factory Staffing</h1>
                    <p className={styles.subtitle}>
                        Efficient workforce for manufacturing units, warehouses, and industrial plants.
                        Scale your production with our reliable staff.
                    </p>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center">Why Choose Us for Industry?</h2>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <Image src="/icons/verified.png" alt="Safety Trained" width={64} height={64} className={styles.icon} />
                            <h3>Safety Trained</h3>
                            <p>Workers familiar with industrial safety protocols and PPE usage.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/target.png" alt="Shift Management" width={64} height={64} className={styles.icon} />
                            <h3>Shift Management</h3>
                            <p>Flexible staffing for day/night shifts and peak production periods.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <Image src="/icons/support.png" alt="Compliance" width={64} height={64} className={styles.icon} />
                            <h3>Full Compliance</h3>
                            <p>We handle all statutory compliances including PF, ESI, and insurance.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles We Provide */}
            <section className="section" style={{ background: 'var(--color-gray-50)' }}>
                <div className="container">
                    <h2 className="text-center">Factory Roles Available</h2>
                    <p className="text-center text-gray" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        From skilled operators to general helpers
                    </p>

                    <div className={styles.roleList}>
                        <RoleCard title="Machine Operators" type="Skilled" />
                        <RoleCard title="Assembly Line Workers" type="Semi-Skilled" />
                        <RoleCard title="Warehouse Staff" type="Unskilled" />
                        <RoleCard title="Forklift Operators" type="Skilled" />
                        <RoleCard title="Packaging Staff" type="Unskilled" />
                        <RoleCard title="Quality Checkers" type="Skilled" />
                        <RoleCard title="Maintenance Staff" type="Skilled" />
                        <RoleCard title="Loading/Unloading" type="Unskilled" />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2>Need Factory Workers?</h2>
                    <p className="subtitle" style={{ color: 'var(--color-gray-700)', marginBottom: 'var(--spacing-lg)' }}>
                        Contact us for bulk hiring and long-term contracts.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href="/find-workers" className="btn btn-primary btn-lg">
                            Hire Factory Staff
                        </Link>
                        <Link href="/contact" className="btn btn-outline btn-lg">
                            Bulk Inquiry
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

function RoleCard({ title, type }: { title: string, type: string }) {
    let badgeClass = 'badge-success';
    if (type === 'Unskilled') badgeClass = 'badge-warning';
    if (type === 'Semi-Skilled') badgeClass = 'badge-primary'; // assuming primary exists or default

    return (
        <div className={styles.roleCard}>
            <h3>{title}</h3>
            <span className={`badge ${badgeClass}`}>
                {type}
            </span>
        </div>
    )
}
