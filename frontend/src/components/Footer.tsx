import Link from 'next/link'
import Image from 'next/image'
import styles from './Footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerGrid}>
                    {/* Company Info */}
                    <div className={styles.footerCol}>
                        <div className={styles.footerBrand}>
                            <div className={styles.brandIcon}>
                                <Image src="/logo.png" alt="RozgaarPao Logo" width={64} height={64} style={{ objectFit: 'contain' }} />
                            </div>
                            <div>
                                <h3 className={styles.brandName}>RozgaarPao</h3>
                                <p className={styles.brandTagline}>
                                    भारत का भरोसेमंद Labor Platform
                                </p>
                            </div>
                        </div>
                        <p className={styles.footerDesc}>
                            Connecting skilled and unskilled workers with businesses across India.
                            Trusted, verified, and reliable workforce solutions.
                        </p>
                        <div className={styles.contactInfo}>
                            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Image src="/icons/phone-call.png" alt="Call" width={18} height={18} />
                                <strong>Call:</strong> +91-XXX-XXX-XXXX
                            </p>
                            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Image src="/icons/whatsapp-logo.png" alt="WhatsApp" width={18} height={18} />
                                <strong>WhatsApp:</strong> +91-XXX-XXX-XXXX
                            </p>
                            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Image src="/icons/email-logo.png" alt="Email" width={18} height={18} />
                                <strong>Email:</strong> info@rozgaarpao.com
                            </p>
                        </div>
                    </div>

                    {/* For Businesses */}
                    <div className={styles.footerCol}>
                        <h4 className={styles.footerTitle}>For Businesses</h4>
                        <ul className={styles.footerLinks}>
                            <li><Link href="/find-workers">Find Workers</Link></li>
                            <li><Link href="/staffing-solutions">Staffing Solutions</Link></li>
                            <li><Link href="/construction-staffing">Construction Staff</Link></li>
                            <li><Link href="/industrial-staffing">Industrial Staff</Link></li>
                            <li><Link href="/request-workers">Request Workers</Link></li>
                        </ul>
                    </div>

                    {/* For Job Seekers */}
                    <div className={styles.footerCol}>
                        <h4 className={styles.footerTitle}>For Job Seekers</h4>
                        <ul className={styles.footerLinks}>
                            <li><Link href="/find-work">Find Work</Link></li>
                            <li><Link href="/worker-registration">Worker Registration</Link></li>
                            <li><Link href="/job-categories">Job Categories</Link></li>
                            <li><Link href="/faqs">FAQs</Link></li>
                            <li><Link href="/safety-tips">Safety Tips</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className={styles.footerCol}>
                        <h4 className={styles.footerTitle}>Company</h4>
                        <ul className={styles.footerLinks}>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                            <li><Link href="/directory">Directory</Link></li>
                            <li><Link href="/terms">Terms & Conditions</Link></li>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.footerBottom}>
                    <p className={styles.copyright}>
                        © 2026 RozgaarPao. All rights reserved. Made with ❤️ in India.
                    </p>
                    <div className={styles.socialLinks}>
                        <a href="#" aria-label="Facebook">
                            <Image src="/icons/facebook.png" alt="Facebook" width={24} height={24} />
                        </a>
                        <a href="#" aria-label="YouTube">
                            <Image src="/icons/youtube.png" alt="YouTube" width={24} height={24} />
                        </a>
                        <a href="#" aria-label="Instagram">
                            <Image src="/icons/instagram.png" alt="Instagram" width={24} height={24} />
                        </a>
                        <a href="#" aria-label="LinkedIn">
                            <Image src="/icons/linkedin.png" alt="LinkedIn" width={24} height={24} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
