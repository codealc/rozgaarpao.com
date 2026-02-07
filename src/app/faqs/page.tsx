'use client';
import { useState } from 'react';
import styles from './style.module.css';

const faqs = [
    {
        question: "How do I register as a worker? | मजदूर के रूप में पंजीकरण कैसे करें?",
        answer: "Click on the 'Find Work' button, enter your mobile number, verify OTP, and fill in your details like name, skill, and location."
    },
    {
        question: "Is RozgaarPao free for workers? | क्या यह मजदूरों के लिए मुफ्त है?",
        answer: "Yes, creating a profile and finding jobs on RozgaarPao is completely free for workers."
    },
    {
        question: "How do I hire workers for my project? | मैं अपने प्रोजेक्ट के लिए मजदूरों को कैसे काम पर रख सकता हूं?",
        answer: "Click on 'Find Workers', search for the skill you need (e.g., Mason, Plumber), and contact them directly or post a job requirement."
    },
    {
        question: "What documents are required? | किन दस्तावेजों की आवश्यकता है?",
        answer: "Workers need a valid ID proof (Aadhar Card) for verification. Employers may need to provide business details."
    },
    {
        question: "How do I get paid? | मुझे भुगतान कैसे मिलेगा?",
        answer: "Payments are discussed and settled directly between the worker and the employer. Ideally, discuss payment terms before starting work."
    },
    {
        question: "Is my personal information safe? | क्या मेरी जानकारी सुरक्षित है?",
        answer: "Yes, we prioritize your privacy. Your personal details are only shared with relevant employers/workers for job purposes."
    }
];

export default function FAQPage() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.container}>
                    <h1>Frequently Asked Questions</h1>
                    <p>Get answers to common queries about RozgaarPao.</p>
                </div>
            </section>

            <div className={styles.container}>
                {faqs.map((faq, index) => (
                    <div key={index} className={`${styles.faqItem} ${activeIndex === index ? styles.active : ''}`}>
                        <button className={styles.question} onClick={() => toggleFAQ(index)}>
                            {faq.question}
                            <span className={styles.toggleIcon}>{activeIndex === index ? '-' : '+'}</span>
                        </button>
                        <div className={styles.answer}>
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
