'use client';

import Link from 'next/link';
import Image from 'next/image';
import styles from './directory.module.css';

export default function DirectoryPage() {
    const cities = [
        { name: 'Delhi NCR', nameHindi: 'दिल्ली एनसीआर', workers: '5000+' },
        { name: 'Mumbai', nameHindi: 'मुंबई', workers: '4500+' },
        { name: 'Pune', nameHindi: 'पुणे', workers: '3000+' },
        { name: 'Bangalore', nameHindi: 'बेंगलुरु', workers: '3500+' },
        { name: 'Hyderabad', nameHindi: 'हैदराबाद', workers: '2800+' },
        { name: 'Chennai', nameHindi: 'चेन्नई', workers: '2500+' },
        { name: 'Ahmedabad', nameHindi: 'अहमदाबाद', workers: '2200+' },
        { name: 'Kolkata', nameHindi: 'कोलकाता', workers: '2000+' }
    ];

    const workerTypes = [
        { name: 'Construction Workers', nameHindi: 'निर्माण कर्मचारी', count: '8000+' },
        { name: 'Factory Workers', nameHindi: 'कारखाना कर्मचारी', count: '6000+' },
        { name: 'Electricians', nameHindi: 'इलेक्ट्रीशियन', count: '1500+' },
        { name: 'Plumbers', nameHindi: 'नलसाज', count: '1200+' },
        { name: 'Carpenters', nameHindi: 'बढ़ई', count: '1000+' },
        { name: 'Drivers', nameHindi: 'ड्राइवर', count: '2500+' },
        { name: 'Warehouse Staff', nameHindi: 'गोदाम स्टाफ', count: '3000+' },
        { name: 'Domestic Helpers', nameHindi: 'घरेलू सहायक', count: '2000+' }
    ];

    return (
        <main className={styles.directoryPage}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Worker Directory | कर्मचारी निर्देशिका</h1>
                    <p className={styles.heroDescription}>
                        Browse our comprehensive directory of verified workers across India
                    </p>
                </div>
            </section>

            {/* Cities */}
            <section className={styles.section}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Browse by Location | स्थान के अनुसार ब्राउज़ करें</h2>
                    <div className={styles.cityGrid}>
                        {cities.map((city, index) => (
                            <Link key={index} href="/find-workers" className={styles.cityCard}>
                                <div className={styles.cityIcon}>
                                    <Image
                                        src="/icons/location-pin.png"
                                        alt="Location"
                                        width={32}
                                        height={32}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                                <h3>{city.name}</h3>
                                <p className={styles.cityHindi}>{city.nameHindi}</p>
                                <span className={styles.workerCount}>{city.workers} workers</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Worker Types */}
            <section className={styles.section} style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Browse by Skill | कौशल के अनुसार ब्राउज़ करें</h2>
                    <div className={styles.typeGrid}>
                        {workerTypes.map((type, index) => (
                            <Link key={index} href="/find-workers" className={styles.typeCard}>
                                <h3>{type.name}</h3>
                                <p className={styles.typeHindi}>{type.nameHindi}</p>
                                <span className={styles.count}>{type.count} available</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Links */}
            <section className={styles.quickLinks}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Quick Links | त्वरित लिंक</h2>
                    <div className={styles.linksGrid}>
                        <Link href="/find-workers" className={styles.linkCard}>
                            <div className={styles.linkIcon}>
                                <Image
                                    src="/icons/factory.png"
                                    alt="For Businesses"
                                    width={48}
                                    height={48}
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                            <h3>For Businesses</h3>
                            <p>Find workers for your projects</p>
                        </Link>
                        <Link href="/find-work" className={styles.linkCard}>
                            <div className={styles.linkIcon}>
                                <Image
                                    src="/icons/briefcase.png"
                                    alt="For Job Seekers"
                                    width={48}
                                    height={48}
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                            <h3>For Job Seekers</h3>
                            <p>Browse available jobs</p>
                        </Link>
                        <Link href="/worker-registration" className={styles.linkCard}>
                            <div className={styles.linkIcon}>
                                <Image
                                    src="/icons/construction-worker.png"
                                    alt="Register as Worker"
                                    width={48}
                                    height={48}
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                            <h3>Register as Worker</h3>
                            <p>Join our platform</p>
                        </Link>
                        <Link href="/contact" className={styles.linkCard}>
                            <div className={styles.linkIcon}>
                                <Image
                                    src="/icons/support.png"
                                    alt="Contact Support"
                                    width={48}
                                    height={48}
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                            <h3>Contact Support</h3>
                            <p>Get help and support</p>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
