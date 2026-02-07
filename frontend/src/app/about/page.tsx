import Image from 'next/image'
import styles from './about.module.css'

export default function AboutPage() {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>About RozgaarPao | हमारे बारे में</h1>
                    <p className={styles.subtitle}>
                        India's Trusted Labor Staffing Platform
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section">
                <div className="container">
                    <div className={styles.missionGrid}>
                        <div className="card">
                            <span className={styles.icon}>
                                <Image src="/icons/target.png" alt="Mission" width={64} height={64} style={{ objectFit: 'contain' }} />
                            </span>
                            <h2>Our Mission | हमारा मिशन</h2>
                            <p>
                                To bridge the gap between skilled workers and businesses, creating employment
                                opportunities and helping businesses grow with reliable workforce solutions.
                            </p>
                            <p className="hindi-text">
                                कुशल श्रमिकों और व्यवसायों के बीच की खाई को पाटना, रोजगार के अवसर पैदा करना
                                और विश्वसनीय कार्यबल समाधान के साथ व्यवसायों को बढ़ने में मदद करना।
                            </p>
                        </div>

                        <div className="card">
                            <span className={styles.icon}>
                                <Image src="/icons/search.png" alt="Vision" width={64} height={64} style={{ objectFit: 'contain' }} />
                            </span>
                            <h2>Our Vision | हमारी दृष्टि</h2>
                            <p>
                                To become India's #1 platform connecting workers with opportunities,
                                ensuring fair wages, safe working conditions, and dignified employment for all.
                            </p>
                            <p className="hindi-text">
                                कर्मचारियों को अवसरों से जोड़ने वाला भारत का नंबर 1 प्लेटफ़ॉर्म बनना,
                                उचित मजदूरी, सुरक्षित कार्य स्थितियाँ और सभी के लिए सम्मानजनक रोजगार सुनिश्चित करना।
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className={`section ${styles.storySection}`}>
                <div className="container">
                    <h2 className="text-center">Our Story | हमारी कहानी</h2>
                    <div className={styles.story}>
                        <p>
                            RozgaarPao was founded in 2024 with a simple mission: make it easy for businesses
                            to find reliable workers and for workers to find stable, well-paying jobs.
                        </p>
                        <p>
                            We saw that many businesses struggled to find skilled labor, while thousands of
                            workers struggled to find consistent work. We created RozgaarPao to solve both problems.
                        </p>
                        <p className="hindi-text">
                            रोज़गारपाओ की स्थापना 2024 में एक सरल मिशन के साथ की गई थी: व्यवसायों के लिए
                            विश्वसनीय श्रमिकों को ढूंढना आसान बनाना और कर्मचारियों के लिए स्थिर, अच्छी तनख्वाह
                            वाली नौकरियां ढूंढना।
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <h2 className="text-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        Why Choose RozgaarPao? | क्यों चुनें?
                    </h2>
                    <div className="grid grid-3">
                        <FeatureCard
                            icon="/icons/verified.png"
                            title="Verified Workers"
                            description="All workers are background-checked and skill-verified before onboarding"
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
                            title="Quality Guarantee"
                            description="Free replacement if worker doesn't meet expectations"
                        />
                        <FeatureCard
                            icon="/icons/support.png"
                            title="24/7 Support"
                            description="Round-the-clock customer support via phone and WhatsApp"
                        />
                        <FeatureCard
                            icon="/icons/chart.png"
                            title="Complete Management"
                            description="From hiring to payroll, we handle everything"
                        />
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className={styles.statsSection}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>5000+</div>
                            <div className={styles.statLabel}>Registered Workers</div>
                            <div className="hindi-text">पंजीकृत श्रमिक</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>1000+</div>
                            <div className={styles.statLabel}>Happy Companies</div>
                            <div className="hindi-text">संतुष्ट कंपनियां</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>10+</div>
                            <div className={styles.statLabel}>Cities Covered</div>
                            <div className="hindi-text">शहर कवर किए</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>50000+</div>
                            <div className={styles.statLabel}>Jobs Completed</div>
                            <div className="hindi-text">नौकरियां पूरी की</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

function FeatureCard({ icon, title, description }: any) {
    return (
        <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: 'var(--spacing-md)', display: 'flex', justifyContent: 'center' }}>
                <Image src={icon} alt={title} width={64} height={64} style={{ objectFit: 'contain' }} />
            </div>
            <h3>{title}</h3>
            <p className="text-gray">{description}</p>
        </div>
    )
}
