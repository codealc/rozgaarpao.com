import Link from 'next/link'
import Image from 'next/image'
import styles from './page.module.css'

export default function Home() {
    return (
        <>
            {/* Split Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroSplit}>
                    {/* Left Side - For Businesses */}
                    <div className={`${styles.heroSide} ${styles.heroBusinesses}`}>
                        <div className={styles.heroContent}>
                            <h1 className={styles.heroTitle}>
                                Need skilled workers for your next project?
                            </h1>
                            <p className={styles.heroSubtitle}>
                                मजदूर चाहिए? Construction, Factory, Warehouse - सभी के लिए
                            </p>
                            <div className={styles.heroButtons}>
                                <Link href="/find-workers" className="btn btn-primary btn-lg">
                                    Find Workers
                                </Link>
                                <Link href="/directory" className="btn btn-outline btn-lg">
                                    Directory
                                </Link>
                            </div>
                            <div className={styles.trustBadges}>
                                <div className={styles.badge}>
                                    <strong>5000+</strong> Workers
                                </div>
                                <div className={styles.badge}>
                                    <strong>1000+</strong> Companies
                                </div>
                                <div className={styles.badge}>
                                    <strong>10+</strong> Cities
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - For Workers */}
                    <div className={`${styles.heroSide} ${styles.heroWorkers}`}>
                        <div className={styles.heroContent}>
                            <h1 className={styles.heroTitle}>
                                Jobs with excellent pay, stability & benefits
                            </h1>
                            <p className={styles.heroSubtitle}>
                                नौकरी पाओ! अच्छी तनख्वाह, सुरक्षित काम
                            </p>
                            <div className={styles.heroButtons}>
                                <Link href="/find-work" className="btn btn-secondary btn-lg">
                                    Find Work
                                </Link>
                                <Link href="/worker-registration" className="btn btn-outline btn-lg">
                                    Register
                                </Link>
                            </div>
                            <div className={styles.features}>
                                <p>✅ Daily Payment Options</p>
                                <p>✅ Safe Work Environment</p>
                                <p>✅ Local & Outstation Jobs</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <h2 className="text-primary">Our Services | हमारी सेवाएं</h2>
                        <p className="text-lg text-gray">
                            Complete workforce solutions for every industry
                        </p>
                    </div>

                    <div className="grid grid-3">
                        <ServiceCard
                            icon="/icons/construction-worker.png"
                            title="Construction Staff"
                            titleHindi="निर्माण स्टाफ"
                            description="Skilled masons, helpers, electricians, plumbers for all construction projects"
                            link="/construction-staffing"
                        />
                        <ServiceCard
                            icon="/icons/factory.png"
                            title="Factory Workers"
                            titleHindi="फैक्ट्री स्टाफ"
                            description="Machine operators, production workers, warehouse staff for manufacturing"
                            link="/industrial-staffing"
                        />
                        <ServiceCard
                            icon="/icons/lightning.png"
                            title="Instant Workers"
                            titleHindi="तुरंत मजदूर"
                            description="On-demand labor solutions available within hours for urgent needs"
                            link="/on-demand"
                        />
                        <ServiceCard
                            icon="/icons/briefcase.png"
                            title="Job Opportunities"
                            titleHindi="नौकरी पाओ"
                            description="Thousands of job openings for skilled and unskilled workers"
                            link="/find-work"
                        />
                        <ServiceCard
                            icon="/icons/chart.png"
                            title="Work Management"
                            titleHindi="काम का प्रबंधन"
                            description="Complete workforce management from hiring to payroll"
                            link="/workforce-management"
                        />
                        <ServiceCard
                            icon="/icons/target.png"
                            title="Staffing Solutions"
                            titleHindi="स्टाफिंग समाधान"
                            description="Customized staffing plans for businesses of all sizes"
                            link="/staffing-solutions"
                        />
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className={`section ${styles.howItWorks}`}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <h2 className="text-white">How It Works | कैसे काम करता है</h2>
                    </div>

                    <div className={styles.stepsGrid}>
                        <StepCard
                            number="1"
                            title="Tell Us Your Need"
                            titleHindi="बताएं क्या चाहिए"
                            description="Share worker requirements or job preferences"
                        />
                        <StepCard
                            number="2"
                            title="We Match Perfectly"
                            titleHindi="हम मिलाते हैं"
                            description="Our system finds the best matches instantly"
                        />
                        <StepCard
                            number="3"
                            title="Start Working"
                            titleHindi="काम शुरू करें"
                            description="Connect and begin work the same day"
                        />
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <h2 className="text-primary">Why RozgaarPao? | क्यों चुनें?</h2>
                    </div>

                    <div className="grid grid-2">
                        <FeatureCard
                            icon="/icons/verified.png"
                            title="Verified Workers"
                            description="All workers are background verified and skill-tested before onboarding"
                        />
                        <FeatureCard
                            icon="/icons/lightning.png"
                            title="Quick Deployment"
                            description="Get workers on-site within 24-48 hours of request"
                        />
                        <FeatureCard
                            icon="/icons/money.png"
                            title="Fair Pricing"
                            description="Transparent pricing with no hidden charges"
                        />
                        <FeatureCard
                            icon="/icons/support.png"
                            title="Replacement Guarantee"
                            description="Free replacement if worker doesn't meet expectations"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>Ready to Get Started?</h2>
                        <p className="hindi-text">आज ही शुरू करें!</p>
                        <div className={styles.ctaButtons}>
                            <Link href="/find-workers" className="btn btn-primary btn-lg">
                                I Need Workers
                            </Link>
                            <Link href="/find-work" className="btn btn-secondary btn-lg">
                                I Need Work
                            </Link>
                            <Link href="/contact" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                                📞 Call Us Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

// Service Card Component
function ServiceCard({ icon, title, titleHindi, description, link }: any) {
    return (
        <Link href={link} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ marginBottom: 'var(--spacing-md)', display: 'flex', justifyContent: 'center' }}>
                <Image
                    src={icon}
                    alt={title}
                    width={80}
                    height={80}
                    style={{ objectFit: 'contain' }}
                />
            </div>
            <h3 style={{ marginBottom: 'var(--spacing-xs)' }}>{title}</h3>
            <p className="hindi-text" style={{ fontSize: '0.9rem', color: 'var(--color-gray-700)', marginBottom: 'var(--spacing-sm)' }}>
                {titleHindi}
            </p>
            <p className="text-gray">{description}</p>
            <p className="text-primary font-semibold" style={{ marginTop: 'var(--spacing-md)' }}>
                Learn More →
            </p>
        </Link>
    )
}

// Step Card Component
function StepCard({ number, title, titleHindi, description }: any) {
    return (
        <div className={styles.stepCard}>
            <div className={styles.stepNumber}>{number}</div>
            <h3>{title}</h3>
            <p className="hindi-text" style={{ fontSize: '0.95rem', marginBottom: 'var(--spacing-sm)' }}>
                {titleHindi}
            </p>
            <p className={styles.stepDesc}>{description}</p>
        </div>
    )
}

// Feature Card Component
function FeatureCard({ icon, title, description }: any) {
    return (
        <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'start' }}>
            <div style={{ flexShrink: 0 }}>
                <Image
                    src={icon}
                    alt={title}
                    width={48}
                    height={48}
                    style={{ objectFit: 'contain' }}
                />
            </div>
            <div>
                <h4>{title}</h4>
                <p className="text-gray">{description}</p>
            </div>
        </div>
    )
}
