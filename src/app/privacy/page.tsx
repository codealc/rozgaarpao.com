'use client';

import styles from './privacy.module.css';

export default function PrivacyPage() {
    return (
        <main className={styles.privacyPage}>
            <div className={styles.container}>
                <h1>Privacy Policy | गोपनीयता नीति</h1>
                <p className={styles.lastUpdated}>Last Updated: February 2026 | अंतिम अपडेट: फरवरी 2026</p>

                <section className={styles.section}>
                    <h2>1. Introduction | परिचय</h2>
                    <p>
                        RozgaarPao ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect,
                        use, disclose, and safeguard your information when you use our platform.
                    </p>
                    <p className={styles.hindi}>
                        RozgaarPao आपकी गोपनीयता की रक्षा के लिए प्रतिबद्ध है। यह नीति बताती है कि हम आपकी जानकारी कैसे एकत्र,
                        उपयोग और सुरक्षित करते हैं।
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>2. Information We Collect | हम जो जानकारी एकत्र करते हैं</h2>

                    <h3>Personal Information | व्यक्तिगत जानकारी:</h3>
                    <ul>
                        <li>Name, phone number, email address</li>
                        <li>Date of birth, gender</li>
                        <li>Address and location details</li>
                        <li>Government-issued ID documents</li>
                        <li>Employment history and skills</li>
                        <li>Bank account details (for payments)</li>
                    </ul>

                    <h3>Usage Data | उपयोग डेटा:</h3>
                    <ul>
                        <li>IP address and device information</li>
                        <li>Browser type and version</li>
                        <li>Pages visited and time spent</li>
                        <li>Search queries and interactions</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>3. How We Use Your Information | हम आपकी जानकारी का उपयोग कैसे करते हैं</h2>
                    <p>We use collected information to:</p>
                    <ul>
                        <li>Provide and maintain our services</li>
                        <li>Match workers with suitable job opportunities</li>
                        <li>Verify worker credentials and background</li>
                        <li>Process payments and transactions</li>
                        <li>Send important notifications and updates</li>
                        <li>Improve our platform and user experience</li>
                        <li>Prevent fraud and ensure security</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>4. Information Sharing | जानकारी साझाकरण</h2>
                    <p>We may share your information with:</p>

                    <h3>With Employers (for Workers):</h3>
                    <ul>
                        <li>Name, contact details, and professional profile</li>
                        <li>Skills, experience, and qualifications</li>
                        <li>Verification status</li>
                    </ul>

                    <h3>With Workers (for Employers):</h3>
                    <ul>
                        <li>Company name and contact information</li>
                        <li>Job details and requirements</li>
                        <li>Work location</li>
                    </ul>

                    <h3>With Third Parties:</h3>
                    <ul>
                        <li>Payment processors (for transactions)</li>
                        <li>Background verification services</li>
                        <li>Government authorities (when legally required)</li>
                    </ul>

                    <p className={styles.important}>
                        <strong>We will NEVER sell your personal information to third parties.</strong>
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>5. Data Security | डेटा सुरक्षा</h2>
                    <p>We implement security measures including:</p>
                    <ul>
                        <li>Encrypted data transmission (HTTPS/SSL)</li>
                        <li>Secure password hashing</li>
                        <li>Regular security audits</li>
                        <li>Access controls and authentication</li>
                        <li>Secure cloud storage</li>
                    </ul>
                    <p>
                        However, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>6. Your Rights | आपके अधिकार</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li><strong>Access:</strong> Request a copy of your personal data</li>
                        <li><strong>Correction:</strong> Update or correct your information</li>
                        <li><strong>Deletion:</strong> Request deletion of your account and data</li>
                        <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                        <li><strong>Data Portability:</strong> Request your data in a portable format</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>7. Cookies and Tracking | कुकीज़ और ट्रैकिंग</h2>
                    <p>We use cookies and similar technologies to:</p>
                    <ul>
                        <li>Remember your preferences and settings</li>
                        <li>Analyze platform usage and performance</li>
                        <li>Provide personalized content</li>
                        <li>Enhance security</li>
                    </ul>
                    <p>You can control cookies through your browser settings.</p>
                </section>

                <section className={styles.section}>
                    <h2>8. Data Retention | डेटा प्रतिधारण</h2>
                    <p>
                        We retain your personal information for as long as necessary to provide our services or as required by law.
                        When you delete your account, we will remove or anonymize your data within 30 days,
                        except for data we are legally required to retain.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>9. Children's Privacy | बच्चों की गोपनीयता</h2>
                    <p>
                        Our services are not intended for individuals under 18 years of age.
                        We do not knowingly collect information from children.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>10. Changes to Privacy Policy | गोपनीयता नीति में परिवर्तन</h2>
                    <p>
                        We may update this Privacy Policy from time to time. We will notify you of any significant changes via
                        email or platform notification. Continued use of our services after changes constitutes acceptance.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>11. Contact Us | हमसे संपर्क करें</h2>
                    <p>For privacy-related questions or concerns, contact us at:</p>
                    <ul>
                        <li><strong>Email:</strong> privacy@rozgaarpao.com</li>
                        <li><strong>Phone:</strong> +91-XXXXXXXXXX</li>
                        <li><strong>Address:</strong> [Your Business Address]</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>12. Compliance | अनुपालन</h2>
                    <p>
                        This Privacy Policy complies with the Information Technology Act, 2000 and the
                        Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.
                    </p>
                </section>
            </div>
        </main>
    );
}
