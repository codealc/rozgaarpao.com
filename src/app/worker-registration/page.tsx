'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './worker-registration.module.css'
import { sendOtp, verifyOtp, registerWorker } from '@/lib/api'

export default function WorkerRegistrationPage() {
    const router = useRouter()
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        otp: '',
        age: '',
        gender: '',
        location: '',
        state: '',
        category: '',
        skills: [] as string[],
        experience: '',
        education: '',
        preferredLocation: '',
        expectedSalary: ''
    })

    const [isOtpSent, setIsOtpSent] = useState(false)
    const [isVerified, setIsVerified] = useState(false)
    const [token, setToken] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    const skillOptions = [
        'Mason | राजमिस्त्री',
        'Carpenter | बढ़ई',
        'Electrician | इलेक्ट्रीशियन',
        'Plumber | प्लंबर',
        'Welder | वेल्डर',
        'Painter | पेंटर',
        'Helper | सहायक',
        'Machine Operator | मशीन ऑपरेटर',
        'Driver | ड्राइवर',
        'Security Guard | सुरक्षा गार्ड'
    ]

    const handleSendOtp = async () => {
        if (!formData.phone || formData.phone.length < 10) {
            setError('Please enter a valid phone number | कृपया सही फोन नंबर दर्ज करें')
            return
        }
        if (!formData.fullName) {
            setError('Please enter your full name | कृपया अपना नाम दर्ज करें')
            return
        }

        setLoading(true)
        setError('')
        try {
            const data: any = await sendOtp(formData.phone) // Capture response
            setIsOtpSent(true)
            setSuccessMessage('OTP sent successfully! | OTP भेजा गया!')

            // Show OTP if in dev mode
            if (data.otp) {
                alert(`Development OTP: ${data.otp}`)
                console.log('OTP:', data.otp)
                // Auto-fill for convenience
                setFormData(prev => ({ ...prev, otp: data.otp }))
            }

            setTimeout(() => setSuccessMessage(''), 3000)
        } catch (err: any) {
            setError(err.message || 'Failed to send OTP')
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOtp = async () => {
        if (!formData.otp) {
            setError('Please enter OTP | कृपया OTP दर्ज करें')
            return
        }

        setLoading(true)
        setError('')
        try {
            const data = await verifyOtp(formData.phone, formData.otp, formData.fullName, 'worker')
            setToken(data.token) // Store token for registration
            setIsVerified(true)
            setSuccessMessage('Phone verified successfully! | फोन सत्यापित हो गया!')
            setTimeout(() => setSuccessMessage(''), 3000)
        } catch (err: any) {
            setError(err.message || 'Invalid OTP')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!isVerified || !token) {
            setError('Please verify your phone number first | कृपया पहले अपना फोन सत्यापित करें')
            window.scrollTo({ top: 0, behavior: 'smooth' })
            return
        }

        setLoading(true)
        setError('')

        try {
            // Prepare data for API
            // Backend expects location as { city, state }
            const payload = {
                ...formData,
                age: parseInt(formData.age, 10),
                location: {
                    city: formData.location,
                    state: formData.state
                }
            }

            // Remove helper fields
            const { otp, state, ...finalPayload } = payload as any

            await registerWorker(token, finalPayload)

            setSuccessMessage('Registration successful! Redirecting... | पंजीकरण सफल! पुन: निर्देशित किया जा रहा है...')
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setTimeout(() => {
                router.push('/find-work') // Redirect to jobs page
            }, 2000)
        } catch (err: any) {
            setError(err.message || 'Registration failed')
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSkillChange = (skill: string) => {
        if (formData.skills.includes(skill)) {
            setFormData({
                ...formData,
                skills: formData.skills.filter(s => s !== skill)
            })
        } else {
            setFormData({
                ...formData,
                skills: [...formData.skills, skill]
            })
        }
    }

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className="container">
                    <div className="text-center">
                        <h1>Worker Registration | मजदूर पंजीकरण</h1>
                        <p className={styles.subtitle}>
                            Register now and get job opportunities directly on your phone
                        </p>
                        <p className="hindi-text" style={{ fontSize: '1.125rem' }}>
                            अभी रजिस्टर करें और अपने फोन पर सीधे नौकरी के अवसर पाएं
                        </p>
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="section">
                <div className="container">
                    <div className={styles.formContainer}>
                        <div className={styles.formCard}>
                            <h2>📝 Register as Worker | कर्मचारी के रूप में पंजीकरण करें</h2>
                            <p className="text-gray">सभी जानकारी सही भरें | Fill all details correctly</p>

                            {error && <div className="alert alert-danger" style={{ color: 'red', marginBottom: '1rem', padding: '10px', backgroundColor: '#fee2e2', borderRadius: '4px' }}>{error}</div>}
                            {successMessage && <div className="alert alert-success" style={{ color: 'green', marginBottom: '1rem', padding: '10px', backgroundColor: '#dcfce7', borderRadius: '4px' }}>{successMessage}</div>}

                            <form onSubmit={handleSubmit} className={styles.form}>
                                {/* Personal Information */}
                                <div className={styles.section}>
                                    <h3>Personal Information | व्यक्तिगत जानकारी</h3>

                                    <div className="form-group">
                                        <label className="form-label">Full Name | पूरा नाम *</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            className="form-input"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            required
                                            disabled={isVerified}
                                        />
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className="form-group">
                                            <label className="form-label">Phone Number | फोन नंबर *</label>
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    className="form-input"
                                                    placeholder="+91-XXX-XXX-XXXX"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={isVerified || isOtpSent}
                                                    style={{ flex: 1 }}
                                                />
                                                {isVerified && <span style={{ color: 'green', alignSelf: 'center', fontWeight: 'bold' }}>✓ Verified</span>}
                                            </div>
                                        </div>

                                        {!isVerified && !isOtpSent && (
                                            <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                    onClick={handleSendOtp}
                                                    disabled={loading}
                                                    style={{ height: '42px' }}
                                                >
                                                    {loading ? 'Sending...' : 'Verify Phone'}
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* OTP Input */}
                                    {isOtpSent && !isVerified && (
                                        <div className="form-group" style={{ marginTop: '1rem' }}>
                                            <label className="form-label">Enter OTP | OTP दर्ज करें *</label>
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <input
                                                    type="text"
                                                    name="otp"
                                                    className="form-input"
                                                    value={formData.otp}
                                                    onChange={handleChange}
                                                    placeholder="Enter OTP sent to your phone"
                                                    required
                                                    style={{ flex: 1 }}
                                                />
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={handleVerifyOtp}
                                                    disabled={loading}
                                                >
                                                    {loading ? 'Verifying...' : 'Verify OTP'}
                                                </button>
                                            </div>
                                            <p style={{ marginTop: '8px', fontSize: '0.875rem' }}>
                                                Incorrect phone number? <button type="button" onClick={() => { setIsOtpSent(false); setIsVerified(false); }} style={{ background: 'none', border: 'none', color: '#0052a3', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>Change Phone Number</button>
                                            </p>
                                        </div>
                                    )}

                                    {/* Rest of the form - Only shown after verification */}
                                    {isVerified && (
                                        <>
                                            <div className={styles.formRow}>
                                                <div className="form-group">
                                                    <label className="form-label">Age | उम्र *</label>
                                                    <input
                                                        type="number"
                                                        name="age"
                                                        className="form-input"
                                                        min="18"
                                                        max="65"
                                                        value={formData.age}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Gender | लिंग *</label>
                                                    <select
                                                        name="gender"
                                                        className="form-select"
                                                        value={formData.gender}
                                                        onChange={handleChange}
                                                        required
                                                    >
                                                        <option value="">Select | चुनें</option>
                                                        <option value="male">Male | पुरुष</option>
                                                        <option value="female">Female | महिला</option>
                                                        <option value="other">Other | अन्य</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className={styles.formRow}>
                                                <div className="form-group">
                                                    <label className="form-label">City | शहर *</label>
                                                    <input
                                                        type="text"
                                                        name="location"
                                                        className="form-input"
                                                        value={formData.location}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="form-group">
                                                    <label className="form-label">State | राज्य *</label>
                                                    <input
                                                        type="text"
                                                        name="state"
                                                        className="form-input"
                                                        value={formData.state}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Work Information - Only shown after verification */}
                                {isVerified && (
                                    <div className={styles.section}>
                                        <h3>Work Information | कार्य जानकारी</h3>

                                        <div className="form-group">
                                            <label className="form-label">Work Category | काम की श्रेणी *</label>
                                            <select
                                                name="category"
                                                className="form-select"
                                                value={formData.category}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select Category</option>
                                                <option value="construction">Construction | निर्माण</option>
                                                <option value="factory">Factory/Manufacturing | फैक्ट्री</option>
                                                <option value="warehouse">Warehouse | गोदाम</option>
                                                <option value="domestic">Domestic Help | घरेलू</option>
                                                <option value="driver">Driver | ड्राइवर</option>
                                                <option value="security">Security | सुरक्षा</option>
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Skills | कौशल * (Select all that apply)</label>
                                            <div className={styles.skillsGrid}>
                                                {skillOptions.map((skill) => (
                                                    <label key={skill} className={styles.skillCheckbox}>
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.skills.includes(skill)}
                                                            onChange={() => handleSkillChange(skill)}
                                                        />
                                                        <span>{skill}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Experience | अनुभव *</label>
                                            <select
                                                name="experience"
                                                className="form-select"
                                                value={formData.experience}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select Experience</option>
                                                <option value="fresher">Fresher / No Experience | नया</option>
                                                <option value="1-2">1-2 years | साल</option>
                                                <option value="3-5">3-5 years | साल</option>
                                                <option value="5+">5+ years | साल</option>
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Education | शिक्षा</label>
                                            <select
                                                name="education"
                                                className="form-select"
                                                value={formData.education}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Education</option>
                                                <option value="no-formal">No Formal Education | कोई नहीं</option>
                                                <option value="primary">Primary School | प्राथमिक</option>
                                                <option value="secondary">Secondary School | माध्यमिक</option>
                                                <option value="high-school">High School | हाई स्कूल</option>
                                                <option value="diploma">Diploma | डिप्लोमा</option>
                                                <option value="graduate">Graduate | स्नातक</option>
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Preferred Work Location | पसंदीदा कार्य स्थान</label>
                                            <input
                                                type="text"
                                                name="preferredLocation"
                                                className="form-input"
                                                placeholder="Delhi, Mumbai, etc."
                                                value={formData.preferredLocation}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Expected Salary | अपेक्षित वेतन</label>
                                            <input
                                                type="text"
                                                name="expectedSalary"
                                                className="form-input"
                                                placeholder="₹500/day or ₹15000/month"
                                                value={formData.expectedSalary}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-secondary btn-lg"
                                            style={{ width: '100%', marginTop: '2rem' }}
                                            disabled={loading}
                                        >
                                            {loading ? 'Registering...' : 'Register Now | अभी पंजीकरण करें'}
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Benefits Sidebar */}
                        <div className={styles.sidebar}>
                            <div className="card">
                                <h3>✅ Registration Benefits</h3>
                                <ul className={styles.benefitsList}>
                                    <li>✓ Free Registration | मुफ्त पंजीकरण</li>
                                    <li>✓ Direct Job Alerts | सीधे नौकरी अलर्ट</li>
                                    <li>✓ Fair Payment | उचित भुगतान</li>
                                    <li>✓ Safe Work Environment | सुरक्षित कार्य</li>
                                    <li>✓ No Hidden Charges | कोई छिपा शुल्क नहीं</li>
                                </ul>
                            </div>

                            <div className="card">
                                <h3>📞 Need Help? | सहायता चाहिए?</h3>
                                <p>Call us for registration assistance</p>
                                <a href="tel:+91XXXXXXXXXX" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>
                                    📱 Call Now
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
