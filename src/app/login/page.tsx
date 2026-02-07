'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import styles from './style.module.css'
import { sendOtp, verifyOtp } from '@/lib/api'

export default function LoginPage() {
    const router = useRouter()
    const [phone, setPhone] = useState('')
    const [otp, setOtp] = useState('')
    const [isOtpSent, setIsOtpSent] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSendOtp = async () => {
        if (!phone || phone.length < 10) {
            setError('कृपया सही फोन नंबर दर्ज करें | Please enter a valid phone number')
            return
        }

        setLoading(true)
        setError('')
        try {
            const data: any = await sendOtp(phone)
            setIsOtpSent(true)

            // Dev mode: show OTP
            if (data.otp) {
                alert(`Development OTP: ${data.otp}`)
                setOtp(data.otp)
            }
        } catch (err: any) {
            setError(err.message || 'Failed to send OTP')
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOtp = async () => {
        if (!otp) {
            setError('कृपया OTP दर्ज करें | Please enter OTP')
            return
        }

        setLoading(true)
        setError('')
        try {
            const data = await verifyOtp(phone, otp, 'User', 'worker')
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
            router.push('/worker-registration')
        } catch (err: any) {
            setError(err.message || 'Invalid OTP')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Left Side - Form */}
                <div className={styles.formSection}>
                    <div className={styles.formContent}>
                        {/* Logo */}
                        <div className={styles.logo}>
                            <Image
                                src="/logo.png"
                                alt="RozgaarPao"
                                width={50}
                                height={50}
                            />
                            <div>
                                <h2>RozgaarPao<sup>™</sup></h2>
                                <p>रोज़गार पाओ</p>
                            </div>
                        </div>

                        {/* Welcome Text */}
                        <div className={styles.welcome}>
                            <h1>👋 Welcome to RozgaarPao</h1>
                            <p>
                                Enter your mobile number or email below to log in or register. If you're a new user, we'll help you create an account in just a few simple steps so you can get started right away.
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className={styles.error}>
                                {error}
                            </div>
                        )}

                        {/* Form */}
                        <div className={styles.form}>
                            {!isOtpSent ? (
                                <>
                                    <div className={styles.inputGroup}>
                                        <label>Enter your mobile number</label>
                                        <div className={styles.phoneInput}>
                                            <span className={styles.prefix}>+91</span>
                                            <input
                                                type="tel"
                                                placeholder=""
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                                maxLength={10}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        className={styles.continueBtn}
                                        onClick={handleSendOtp}
                                        disabled={loading || phone.length < 10}
                                    >
                                        {loading ? 'Sending OTP...' : 'Continue'}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div className={styles.inputGroup}>
                                        <label>Enter OTP sent to +91 {phone}</label>
                                        <input
                                            type="text"
                                            placeholder="Enter 6-digit OTP"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                            maxLength={6}
                                            className={styles.otpInput}
                                        />
                                    </div>

                                    <button
                                        className={styles.continueBtn}
                                        onClick={handleVerifyOtp}
                                        disabled={loading || otp.length < 4}
                                    >
                                        {loading ? 'Verifying...' : 'Verify & Continue'}
                                    </button>

                                    <button
                                        className={styles.changeBtn}
                                        onClick={() => { setIsOtpSent(false); setOtp(''); }}
                                    >
                                        Change Phone Number
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Terms */}
                        <p className={styles.terms}>
                            By continuing, you agree to our{' '}
                            <Link href="/terms">terms of service</Link> and{' '}
                            <Link href="/privacy">privacy policy</Link>
                        </p>
                    </div>
                </div>

                {/* Right Side - Image */}
                <div className={styles.imageSection}>
                    <Image
                        src="/images/construction-bg.jpg"
                        alt="Construction Site"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>
            </div>
        </div>
    )
}
