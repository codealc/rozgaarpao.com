'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './find-workers.module.css'

export default function FindWorkersPage() {
    const [formData, setFormData] = useState({
        companyName: '',
        contactPerson: '',
        phone: '',
        location: '',
        workerType: '',
        skillLevel: '',
        quantity: '',
        duration: '',
        startDate: '',
        message: ''
    })

    const [successMessage, setSuccessMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500))

        console.log('Worker Request:', formData)

        setSuccessMessage('Request submitted! We will contact you shortly. | अनुरोध प्रस्तुत! हम आप से जल्द संपर्क करेंगे।')

        // Reset form
        setFormData({
            companyName: '',
            contactPerson: '',
            phone: '',
            location: '',
            workerType: '',
            skillLevel: '',
            quantity: '',
            duration: '',
            startDate: '',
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
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className="text-center">
                        <h1>Find Skilled Workers | मजदूर खोजें</h1>
                        <p className={styles.subtitle}>
                            Get verified, job-ready workers for your business within 24-48 hours
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section">
                <div className="container">
                    <div className={styles.contentGrid}>
                        {/* Form */}
                        <div className={styles.formCard}>
                            <h2>Request Workers | मजदूर का अनुरोध करें</h2>
                            <p className="text-gray">
                                Fill out the form below and we'll connect you with the right workers
                            </p>

                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className="form-group">
                                    <label className="form-label">Company Name | कंपनी का नाम *</label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        className="form-input"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Contact Person | संपर्क व्यक्ति *</label>
                                    <input
                                        type="text"
                                        name="contactPerson"
                                        className="form-input"
                                        value={formData.contactPerson}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Phone Number | फोन नंबर *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="form-input"
                                        placeholder="+91-XXX-XXX-XXXX"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Location | स्थान *</label>
                                    <input
                                        type="text"
                                        name="location"
                                        className="form-input"
                                        placeholder="City, State"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Worker Type | मजदूर का प्रकार *</label>
                                    <select
                                        name="workerType"
                                        className="form-select"
                                        value={formData.workerType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Type</option>
                                        <option value="construction">Construction | निर्माण</option>
                                        <option value="factory">Factory/Manufacturing | फैक्ट्री</option>
                                        <option value="warehouse">Warehouse/Logistics | गोदाम</option>
                                        <option value="domestic">Domestic Help | घरेलू सहायक</option>
                                        <option value="other">Other | अन्य</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Skill Level | कौशल स्तर *</label>
                                    <select
                                        name="skillLevel"
                                        className="form-select"
                                        value={formData.skillLevel}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Skill Level</option>
                                        <option value="unskilled">Unskilled | अकुशल</option>
                                        <option value="semi-skilled">Semi-Skilled | अर्द्ध-कुशल</option>
                                        <option value="skilled">Skilled | कुशल</option>
                                        <option value="highly-skilled">Highly Skilled | अति कुशल</option>
                                    </select>
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label">Quantity | संख्या *</label>
                                        <input
                                            type="number"
                                            name="quantity"
                                            className="form-input"
                                            min="1"
                                            value={formData.quantity}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Duration | अवधि *</label>
                                        <select
                                            name="duration"
                                            className="form-select"
                                            value={formData.duration}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Duration</option>
                                            <option value="daily">Daily | दैनिक</option>
                                            <option value="weekly">Weekly | साप्ताहिक</option>
                                            <option value="monthly">Monthly | मासिक</option>
                                            <option value="long-term">Long Term | दीर्घकालिक</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Start Date | शुरू करने की तारीख</label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        className="form-input"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Additional Requirements | अतिरिक्त जानकारी</label>
                                    <textarea
                                        name="message"
                                        className="form-textarea"
                                        placeholder="Any specific requirements or job details..."
                                        value={formData.message}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    style={{ width: '100%' }}
                                    disabled={loading}
                                >
                                    {loading ? 'Submitting... | प्रस्तुत हो रहा है...' : 'Submit Request | अनुरोध भेजें'}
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

                        {/* Benefits Sidebar */}
                        <div className={styles.sidebar}>
                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/verified.png" alt="Why Choose Us" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Why Choose Us
                                </h3>
                                <ul className={styles.benefitsList}>
                                    <li>✓ Verified & Background Checked Workers</li>
                                    <li>✓ Quick Deployment (24-48 hours)</li>
                                    <li>✓ Replacement Guarantee</li>
                                    <li>✓ Transparent Pricing</li>
                                    <li>✓ 24/7 Support</li>
                                </ul>
                            </div>

                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/phone-call.png" alt="Urgent Help" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Need Urgent Help?
                                </h3>
                                <p>Call us directly for immediate assistance</p>
                                <a href="tel:+91XXXXXXXXXX" className="btn btn-secondary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>
                                    📱 Call Now
                                </a>
                                <a href="https://wa.me/91XXXXXXXXXX" className="btn btn-outline" style={{ width: '100%', marginTop: 'var(--spacing-sm)' }}>
                                    💬 WhatsApp
                                </a>
                            </div>

                            <div className="card">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Image src="/icons/target.png" alt="Popular" width={24} height={24} style={{ objectFit: 'contain' }} />
                                    Popular Categories
                                </h3>
                                <div className={styles.categoryTags}>
                                    <span className="badge">Construction</span>
                                    <span className="badge badge-success">Factory</span>
                                    <span className="badge badge-warning">Warehouse</span>
                                    <span className="badge">Electrician</span>
                                    <span className="badge badge-success">Plumber</span>
                                    <span className="badge">Mason</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
