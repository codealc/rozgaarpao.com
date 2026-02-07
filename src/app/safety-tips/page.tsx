import Link from 'next/link'
import styles from './style.module.css'

export default function SafetyTipsPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <h1>Safety Tips for Workers</h1>
                    <p>Your safety is our priority. Follow these guidelines to stay safe on the job.</p>
                </div>
            </section>

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2>Site Safety Essentials | कार्यस्थल सुरक्षा</h2>
                    <ul className={styles.tipList}>
                        <li>Always wear protective gear (Helmet, Safety Shoes, Gloves).</li>
                        <li>Follow all safety signs and warnings at the construction site.</li>
                        <li>Do not operate machinery without proper training.</li>
                        <li>Report any unsafe conditions to your supervisor immediately.</li>
                        <li>Stay hydrated and take breaks in extreme heat.</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>Payment Safety | भुगतान सुरक्षा</h2>
                    <ul className={styles.tipList}>
                        <li>Discuss payment terms clearly before starting work.</li>
                        <li>Keep a record of your work hours and tasks.</li>
                        <li>Avoid sharing your bank OTP or PIN with anyone.</li>
                        <li>Ideally, accept payments through traceable methods (Bank Transfer, UPI).</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>Scam Prevention | धोखाधड़ी से बचाव</h2>
                    <ul className={styles.tipList}>
                        <li>RozgaarPao does not charge workers for job placement. Report anyone asking for money.</li>
                        <li>Verify the employer's details before accepting long-term contracts.</li>
                        <li>Be cautious of jobs that sound too good to be true.</li>
                    </ul>
                </section>

                <div className={styles.emergencyBox}>
                    <h3>Emergency Contact | आपातकालीन संपर्क</h3>
                    <p>In case of any emergency or accident at work:</p>
                    <ul>
                        <li>Call Ambulance: 102 / 108</li>
                        <li>Polynomial: 100</li>
                        <li>RozgaarPao Support: +91-XXXXXXXXXX</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
