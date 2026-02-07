'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './contact.module.css'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })
    const [successMessage, setSuccessMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500))

        console.log('Contact Form:', formData)

        setSuccessMessage('Message sent successfully! We will contact you soon. | संदेश सफलतापूर्वक भेजा गया!')

        // Reset form
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        })

        setLoading(false)

        // Clear success message after 5 seconds
        setTimeout(() => setSuccessMessage(''), 5000)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Contact Us | संपर्क करें</h1>
                    <p className={styles.subtitle}>
                        We're here to help | हम मदद के लिए हैं
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section">
                <div className="container">
                    <div className={styles.contentGrid}>
                        {/* Contact Form */}
                        <div className={styles.formCard}>
                            <h2>Send Us a Message | संदेश भेजें</h2>
                            <p className="text-gray">Fill the form and we'll get back to you soon</p>

                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className="form-group">
                                    <label className="form-label">Name | नाम *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label">Email | ईमेल *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-input"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Phone | फोन *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-input"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Subject | विषय *</label>
                                    <select
                                        name="subject"
                                        className="form-select"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Subject</option>
                                        <option value="worker-request">Worker Request | मजदूर का अनुरोध</option>
                                        <option value="job-inquiry">Job Inquiry | नौकरी पूछताछ</option>
                                        <option value="support">Support | सहायता</option>
                                        <option value="partnership">Partnership | साझेदारी</option>
                                        <option value="other">Other | अन्य</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Message | संदेश *</label>
                                    <textarea
                                        name="message"
                                        className="form-textarea"
                                        rows={6}
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    style={{ width: '100%' }}
                                    disabled={loading}
                                >
                                    {loading ? 'Sending... | भेजा जा रहा है...' : 'Send Message | संदेश भेजें'}
                                </button>

                                {successMessage && (
                                    <div className="alert alert-success" style={{
                                        backgroundColor: '#dcfce7',
                                        color: '#166534',
                                        padding: '1rem',
                                        borderRadius: '0.5rem',
                                        marginTop: '1rem',
                                        border: '1px solid #bbf7d0'
                                    }}>
                                        {successMessage}
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Contact Info Sidebar */}
                        <div className={styles.sidebar}>
                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/phone-call.png" alt="Call" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Call Us
                                </h3>
                                <p className="text-lg font-semibold">+91-XXX-XXX-XXXX</p>
                                <p className="text-gray">Mon - Sat: 9 AM - 6 PM</p>
                                <a href="tel:+91XXXXXXXXXX" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>
                                    Call Now
                                </a>
                            </div>

                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/whatsapp-logo.png" alt="WhatsApp" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    WhatsApp
                                </h3>
                                <p className="text-lg font-semibold">+91-XXX-XXX-XXXX</p>
                                <p className="text-gray">24/7 Available</p>
                                <a href="https://wa.me/91XXXXXXXXXX" className="btn btn-secondary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }} target="_blank" rel="noopener noreferrer">
                                    Open WhatsApp
                                </a>
                            </div>

                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/email-logo.png" alt="Email" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Email
                                </h3>
                                <p className="text-lg">info@rozgaarpao.com</p>
                                <p className="text-lg">support@rozgaarpao.com</p>
                            </div>

                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/location-pin.png" alt="Location" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Head Office
                                </h3>
                                <p>
                                    RozgaarPao Pvt Ltd<br />
                                    123, Business Tower<br />
                                    Connaught Place<br />
                                    New Delhi - 110001<br />
                                    India
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Branch Locations */}
                    <div className={styles.branchSection}>
                        <h2 className="text-center">Our Branches | हमारी शाखाएं</h2>
                        <div className={styles.branchGrid}>
                            <BranchCard city="Delhi" address="Connaught Place" phone="+91-XXX-XXX-XX01" />
                            <BranchCard city="Mumbai" address="Andheri East" phone="+91-XXX-XXX-XX02" />
                            <BranchCard city="Bangalore" address="MG Road" phone="+91-XXX-XXX-XX03" />
                            <BranchCard city="Pune" address="Hinjewadi" phone="+91-XXX-XXX-XX04" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

function BranchCard({ city, address, phone }: any) {
    return (
        <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Image src="/icons/location-pin.png" alt="Location" width={20} height={20} style={{ objectFit: 'contain' }} />
                {city}
            </h3>
            <p>{address}</p>
            <p className="text-primary font-semibold">{phone}</p>
        </div>
    )
}
