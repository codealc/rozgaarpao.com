'use client';

import Link from 'next/link';
import Image from 'next/image';
import styles from './job-seekers.module.css';

export default function JobSeekersPage() {
    const jobCategories = [
        {
            name: 'Construction Workers',
            nameHindi: 'निर्माण कर्मचारी',
            icon: '/icons/construction-worker.png',
            jobs: ['Mason', 'Helper', 'Painter', 'Steel Fixer', 'Concrete Worker'],
            demand: 'High Demand'
        },
        {
            name: 'Factory Workers',
            nameHindi: 'कारखाना कर्मचारी',
            icon: '/icons/factory.png',
            jobs: ['Machine Operator', 'Assembly Worker', 'Packing Staff', 'Quality Checker'],
            demand: 'High Demand'
        },
        {
            name: 'Warehouse Staff',
            nameHindi: 'गोदाम स्टाफ',
            icon: '/icons/warehouse.png',
            jobs: ['Loader', 'Unloader', 'Forklift Operator', 'Inventory Assistant'],
            demand: 'Medium Demand'
        },
        {
            name: 'Electricians',
            nameHindi: 'इलेक्ट्रीशियन',
            icon: '/icons/lightbulb.png',
            jobs: ['Residential Electrician', 'Industrial Electrician', 'Maintenance Electrician'],
            demand: 'High Demand'
        },
        {
            name: 'Plumbers',
            nameHindi: 'नलसाज',
            icon: '/icons/tools.png',
            jobs: ['Residential Plumber', 'Commercial Plumber', 'Pipe Fitter'],
            demand: 'Medium Demand'
        },
        {
            name: 'Carpenters',
            nameHindi: 'बढ़ई',
            icon: '/icons/saw.png',
            jobs: ['Furniture Carpenter', 'Construction Carpenter', 'Finishing Carpenter'],
            demand: 'Medium Demand'
        },
        {
            name: 'Drivers',
            nameHindi: 'ड्राइवर',
            icon: '/icons/car.png',
            jobs: ['Delivery Driver', 'Truck Driver', 'Personal Driver'],
            demand: 'High Demand'
        },
        {
            name: 'Domestic Helpers',
            nameHindi: 'घरेलू सहायक',
            icon: '/icons/house.png',
            jobs: ['House Cleaning', 'Cook', 'Babysitter', 'Elder Care'],
            demand: 'High Demand'
        }
    ];

    const benefits = [
        {
            icon: '/icons/briefcase.png',
            title: 'Regular Work',
            titleHindi: 'नियमित काम',
            description: 'Access to consistent job opportunities'
        },
        {
            icon: '/icons/money.png',
            title: 'Fair Wages',
            titleHindi: 'उचित वेतन',
            description: 'Competitive pay rates for all skills'
        },
        {
            icon: '/icons/verified.png',
            title: 'Free Registration',
            titleHindi: 'मुफ्त पंजीकरण',
            description: 'No registration or placement fees'
        },
        {
            icon: '/icons/search.png',
            title: 'Easy Process',
            titleHindi: 'आसान प्रक्रिया',
            description: 'Simple registration and job matching'
        }
    ];

    return (
        <main className={styles.jobSeekersPage}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Find Your Next Job Opportunity</h1>
                    <p className={styles.heroSubtitle}>नौकरी खोजें - रोज़गार पाएं</p>
                    <p className={styles.heroDescription}>
                        Connect with top employers across India. From construction to hospitality,
                        find the right job that matches your skills and experience.
                    </p>
                    <div className={styles.heroButtons}>
                        <Link href="/find-work" className="btn btn-primary btn-lg">
                            Browse Jobs
                        </Link>
                        <Link href="/worker-registration" className="btn btn-outline btn-lg">
                            Register as Worker
                        </Link>
                    </div>
                </div>
            </section>

            {/* Job Categories */}
            <section className={styles.categories}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Jobs by Trade | व्यापार द्वारा नौकरियां</h2>
                    <p className={styles.sectionSubtitle}>
                        Explore opportunities across different skill categories
                    </p>

                    <div className={styles.categoryGrid}>
                        {jobCategories.map((category, index) => (
                            <div key={index} className={styles.categoryCard}>
                                <div className={styles.categoryHeader}>
                                    <div className={styles.categoryIcon}>
                                        <Image
                                            src={category.icon}
                                            alt={category.name}
                                            width={56}
                                            height={56}
                                            style={{ objectFit: 'contain' }}
                                        />
                                    </div>
                                    <span className={styles.demand}>{category.demand}</span>
                                </div>
                                <h3>{category.name}</h3>
                                <p className={styles.categoryHindi}>{category.nameHindi}</p>
                                <ul className={styles.jobList}>
                                    {category.jobs.map((job, idx) => (
                                        <li key={idx}>• {job}</li>
                                    ))}
                                </ul>
                                <Link href="/find-work" className={styles.categoryLink}>
                                    View Jobs →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className={styles.benefits}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Why Work With RozgaarPao</h2>
                    <div className={styles.benefitsGrid}>
                        {benefits.map((benefit, index) => (
                            <div key={index} className={styles.benefitCard}>
                                <div className={styles.benefitIcon}>
                                    <Image
                                        src={benefit.icon}
                                        alt={benefit.title}
                                        width={48}
                                        height={48}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                                <h3>{benefit.title}</h3>
                                <p className={styles.benefitHindi}>{benefit.titleHindi}</p>
                                <p>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How to Get Started */}
            <section className={styles.howItWorks}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>How to Get Started | कैसे शुरू करें</h2>
                    <div className={styles.steps}>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>1</div>
                            <h3>Register</h3>
                            <p className={styles.stepHindi}>पंजीकरण करें</p>
                            <p>Create your profile with your skills and experience</p>
                        </div>
                        <div className={styles.stepArrow}>→</div>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>2</div>
                            <h3>Get Verified</h3>
                            <p className={styles.stepHindi}>सत्यापित हों</p>
                            <p>Our team will verify your documents and skills</p>
                        </div>
                        <div className={styles.stepArrow}>→</div>
                        <div className={styles.step}>
                            <div className={styles.stepNumber}>3</div>
                            <h3>Start Working</h3>
                            <p className={styles.stepHindi}>काम शुरू करें</p>
                            <p>Get matched with jobs and start earning</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <h2>Ready to Find Work?</h2>
                    <p>Join thousands of workers who have found jobs through RozgaarPao</p>
                    <Link href="/worker-registration" className="btn btn-primary btn-lg">
                        Register Now - It's Free!
                    </Link>
                </div>
            </section>
        </main>
    );
}
