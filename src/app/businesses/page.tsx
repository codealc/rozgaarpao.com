'use client';

import Link from 'next/link';
import Image from 'next/image';
import styles from './businesses.module.css';

export default function BusinessesPage() {
    const industries = [
        {
            name: 'Construction',
            nameHindi: 'निर्माण',
            icon: '/icons/construction-worker.png',
            services: ['Residential Construction', 'Commercial Projects', 'Heavy Industrial', 'Construction Management']
        },
        {
            name: 'Manufacturing',
            nameHindi: 'विनिर्माण',
            icon: '/icons/factory.png',
            services: ['Assembly Line Workers', 'Machine Operators', 'Quality Control', 'Production Staff']
        },
        {
            name: 'Warehouse & Logistics',
            nameHindi: 'गोदाम और रसद',
            icon: '/icons/warehouse.png',
            services: ['Warehouse Workers', 'Forklift Operators', 'Inventory Management', 'Loading/Unloading']
        },
        {
            name: 'Hospitality',
            nameHindi: 'आतिथ्य',
            icon: '/icons/hotel.png',
            services: ['Hotel Staff', 'Restaurant Workers', 'Housekeeping', 'Event Management']
        },
        {
            name: 'Skilled Trades',
            nameHindi: 'कुशल व्यापार',
            icon: '/icons/tools.png',
            services: ['Electricians', 'Plumbers', 'Carpenters', 'HVAC Technicians']
        },
        {
            name: 'Domestic Services',
            nameHindi: 'घरेलू सेवाएं',
            icon: '/icons/house.png',
            services: ['Housekeeping', 'Cooks', 'Drivers', 'Caretakers']
        }
    ];

    const benefits = [
        {
            icon: '/icons/verified.png',
            title: 'Verified Workers',
            titleHindi: 'सत्यापित कर्मचारी',
            description: 'All workers undergo background checks and skill verification'
        },
        {
            icon: '/icons/lightning.png',
            title: 'Quick Deployment',
            titleHindi: 'त्वरित तैनाती',
            description: 'Get qualified workers within 24-48 hours'
        },
        {
            icon: '/icons/money.png',
            title: 'Cost Effective',
            titleHindi: 'लागत प्रभावी',
            description: 'Competitive rates with flexible payment options'
        },
        {
            icon: '/icons/support.png',
            title: 'Dedicated Support',
            titleHindi: 'समर्पित सहायता',
            description: '24/7 customer support and replacement guarantee'
        }
    ];

    return (
        <main className={styles.businessesPage}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Staffing Solutions for Every Industry</h1>
                    <p className={styles.heroSubtitle}>व्यापार के लिए स्टाफिंग समाधान</p>
                    <p className={styles.heroDescription}>
                        Access India's largest network of skilled and verified workers for your business needs.
                        From construction to manufacturing, we provide quality staffing solutions.
                    </p>
                    <div className={styles.heroButtons}>
                        <Link href="/find-workers" className="btn btn-primary btn-lg">
                            Request Workers Now
                        </Link>
                        <Link href="/contact" className="btn btn-outline btn-lg">
                            Talk to an Expert
                        </Link>
                    </div>
                </div>
            </section>

            {/* Industries We Serve */}
            <section className={styles.industries}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Industries We Serve | हम किस उद्योग की सेवा करते हैं</h2>
                    <p className={styles.sectionSubtitle}>
                        Specialized staffing solutions across multiple sectors
                    </p>

                    <div className={styles.industryGrid}>
                        {industries.map((industry, index) => (
                            <div key={index} className={styles.industryCard}>
                                <div className={styles.industryIcon}>
                                    <Image
                                        src={industry.icon}
                                        alt={industry.name}
                                        width={64}
                                        height={64}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                                <h3>{industry.name}</h3>
                                <p className={styles.industryHindi}>{industry.nameHindi}</p>
                                <ul className={styles.serviceList}>
                                    {industry.services.map((service, idx) => (
                                        <li key={idx}>{service}</li>
                                    ))}
                                </ul>
                                <Link href="/find-workers" className={styles.industryLink}>
                                    Get Workers →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className={styles.benefits}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Why Choose RozgaarPao</h2>
                    <div className={styles.benefitsGrid}>
                        {benefits.map((benefit, index) => (
                            <div key={index} className={styles.benefitCard}>
                                <div className={styles.benefitIcon}>
                                    <Image
                                        src={benefit.icon}
                                        alt={benefit.title}
                                        width={56}
                                        height={56}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                                <h3>{benefit.title}</h3>
                                <p className={styles.benefitHindi}>{benefit.titleHindi}</p>
                                <p className={styles.benefitDescription}>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className={styles.howItWorks}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>How It Works | यह कैसे काम करता है</h2>
                    <div className={styles.steps}>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>1</div>
                            <h3>Submit Your Request</h3>
                            <p>Tell us about your staffing needs - number of workers, skills required, duration</p>
                        </div>
                        <div className={styles.stepArrow}>→</div>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>2</div>
                            <h3>We Match Workers</h3>
                            <p>Our team finds and verifies suitable candidates from our database</p>
                        </div>
                        <div className={styles.stepArrow}>→</div>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>3</div>
                            <h3>Start Working</h3>
                            <p>Workers arrive at your location ready to work</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className="container">
                    <h2>Ready to Find Workers for Your Business?</h2>
                    <p>Get started today and access quality staffing solutions</p>
                    <Link href="/find-workers" className="btn btn-primary btn-lg">
                        Request Workers
                    </Link>
                </div>
            </section>
        </main>
    );
}
