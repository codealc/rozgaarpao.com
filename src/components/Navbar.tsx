'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav className={styles.navbar}>
            <div className="container">
                <div className={styles.navContainer}>
                    {/* Logo */}
                    <Link href="/" className={styles.logo}>
                        <div className={styles.logoIcon}>
                            <Image src="/logo.png" alt="RozgaarPao Logo" width={48} height={48} style={{ objectFit: 'contain' }} />
                        </div>
                        <div className={styles.logoText}>
                            <span className={styles.logoTitle}>RozgaarPao</span>
                            <span className={styles.logoSubtitle}>रोज़गार पाओ</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className={styles.navLinks}>
                        <div className={styles.navGroup}>
                            <Link href="/businesses" className={styles.navLink}>
                                Businesses
                                <span className="hindi-text"> | व्यापार</span>
                            </Link>
                            <Link href="/job-seekers" className={styles.navLink}>
                                Job Seekers
                                <span className="hindi-text"> | नौकरी</span>
                            </Link>
                            <Link href="/directory" className={styles.navLink}>
                                Directory
                                <span className="hindi-text"> | निर्देशिका</span>
                            </Link>
                            <Link href="/about" className={styles.navLink}>
                                About
                            </Link>
                            <Link href="/contact" className={styles.navLink}>
                                Contact
                            </Link>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className={styles.navActions}>
                        <Link href="/find-workers" className="btn btn-primary">
                            Find Workers
                        </Link>
                        <Link href="/find-work" className="btn btn-secondary">
                            Find Work
                        </Link>
                        <Link href="/login" className="btn btn-primary">
                            Join Us
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={styles.mobileMenuButton}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className={styles.mobileMenu}>
                        <Link href="/businesses" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
                            Businesses | <span className="hindi-text">व्यापार</span>
                        </Link>
                        <Link href="/job-seekers" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
                            Job Seekers | <span className="hindi-text">नौकरी</span>
                        </Link>
                        <Link href="/directory" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
                            Directory
                        </Link>
                        <Link href="/about" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
                            About Us
                        </Link>
                        <Link href="/contact" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
                            Contact
                        </Link>
                        <div className={styles.mobileCTA}>
                            <Link href="/find-workers" className="btn btn-primary btn-lg">
                                Find Workers
                            </Link>
                            <Link href="/find-work" className="btn btn-secondary btn-lg">
                                Find Work
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}
