'use client';

import styles from './terms.module.css';

export default function TermsPage() {
    return (
        <main className={styles.termsPage}>
            <div className={styles.container}>
                <h1>Terms and Conditions | नियम और शर्तें</h1>
                <p className={styles.lastUpdated}>Last Updated: February 2026 | अंतिम अपडेट: फरवरी 2026</p>

                <section className={styles.section}>
                    <h2>1. Acceptance of Terms | शर्तों की स्वीकृति</h2>
                    <p>
                        By accessing and using RozgaarPao's services, you accept and agree to be bound by these Terms and Conditions.
                        If you do not agree, please do not use our services.
                    </p>
                    <p className={styles.hindi}>
                        RozgaarPao की सेवाओं का उपयोग करके, आप इन नियमों और शर्तों से बंधे होने के लिए सहमत हैं।
                        यदि आप सहमत नहीं हैं, तो कृपया हमारी सेवाओं का उपयोग न करें।
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>2. Services Provided | प्रदान की गई सेवाएं</h2>
                    <p>
                        RozgaarPao is a labor staffing platform that connects businesses with skilled workers.
                        We provide:
                    </p>
                    <ul>
                        <li>Worker placement and recruitment services</li>
                        <li>Job posting and matching services</li>
                        <li>Worker verification and background checks</li>
                        <li>Payment facilitation (where applicable)</li>
                    </ul>
                    <p className={styles.hindi}>
                        RozgaarPao एक श्रम स्टाफिंग प्लेटफ़ॉर्म है जो व्यवसायों को कुशल कर्मचारियों से जोड़ता है।
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>3. User Responsibilities | उपयोगकर्ता की जिम्मेदारियां</h2>
                    <h3>For Workers | कर्मचारियों के लिए:</h3>
                    <ul>
                        <li>Provide accurate personal and professional information</li>
                        <li>Maintain valid identification documents</li>
                        <li>Honor job commitments and maintain professional conduct</li>
                        <li>Report any safety concerns immediately</li>
                    </ul>

                    <h3>For Businesses | व्यवसायों के लिए:</h3>
                    <ul>
                        <li>Provide accurate job descriptions and requirements</li>
                        <li>Ensure safe working conditions</li>
                        <li>Make timely payments as agreed</li>
                        <li>Comply with all labor laws and regulations</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>4. Payment Terms | भुगतान की शर्तें</h2>
                    <p>
                        <strong>For Businesses:</strong> Payment for services must be made as per the agreed terms.
                        Late payments may result in service suspension.
                    </p>
                    <p>
                        <strong>For Workers:</strong> Wages will be paid as per the employment agreement.
                        Any payment disputes should be reported immediately.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>5. Liability and Disclaimers | दायित्व और अस्वीकरण</h2>
                    <p>
                        RozgaarPao acts as an intermediary platform. We:
                    </p>
                    <ul>
                        <li>Do not guarantee employment or worker availability</li>
                        <li>Are not liable for disputes between workers and employers</li>
                        <li>Verify workers to the best of our ability but cannot guarantee accuracy</li>
                        <li>Are not responsible for workplace accidents or injuries</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>6. Account Termination | खाता समाप्ति</h2>
                    <p>
                        We reserve the right to suspend or terminate accounts that:
                    </p>
                    <ul>
                        <li>Violate these terms and conditions</li>
                        <li>Provide false or misleading information</li>
                        <li>Engage in fraudulent activities</li>
                        <li>Abuse or harass other users</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>7. Dispute Resolution | विवाद समाधान</h2>
                    <p>
                        Any disputes arising from the use of our services shall be resolved through:
                    </p>
                    <ol>
                        <li>Direct negotiation between parties</li>
                        <li>Mediation facilitated by RozgaarPao</li>
                        <li>Arbitration as per Indian laws</li>
                    </ol>
                </section>

                <section className={styles.section}>
                    <h2>8. Governing Law | शासी कानून</h2>
                    <p>
                        These Terms and Conditions are governed by the laws of India.
                        Any legal proceedings shall be subject to the exclusive jurisdiction of courts in [Your City/State].
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>9. Changes to Terms | शर्तों में परिवर्तन</h2>
                    <p>
                        RozgaarPao reserves the right to modify these terms at any time.
                        Users will be notified of significant changes via email or platform notifications.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>10. Contact Information | संपर्क जानकारी</h2>
                    <p>For questions about these Terms and Conditions, please contact us:</p>
                    <ul>
                        <li><strong>Email:</strong> legal@rozgaarpao.com</li>
                        <li><strong>Phone:</strong> +91-XXXXXXXXXX</li>
                        <li><strong>Address:</strong> [Your Business Address]</li>
                    </ul>
                </section>
            </div>
        </main>
    );
}
