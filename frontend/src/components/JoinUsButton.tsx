'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './JoinUsButton.module.css'

export default function JoinUsButton() {
    const [isVisible, setIsVisible] = useState(false)
    const [isExpanded, setIsExpanded] = useState(true)

    useEffect(() => {
        // Show button after a short delay
        const timer = setTimeout(() => {
            setIsVisible(true)
        }, 1000)

        // Collapse after 5 seconds
        const collapseTimer = setTimeout(() => {
            setIsExpanded(false)
        }, 6000)

        return () => {
            clearTimeout(timer)
            clearTimeout(collapseTimer)
        }
    }, [])

    if (!isVisible) return null

    return (
        <div
            className={`${styles.container} ${isExpanded ? styles.expanded : ''}`}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
            <Link href="/login" className={styles.button}>
                <span className={styles.icon}>✨</span>
                <div className={styles.content}>
                    <span className={styles.title}>JOIN US</span>
                    <span className={styles.subtitle}>Click To Sign Up</span>
                </div>
            </Link>
        </div>
    )
}
