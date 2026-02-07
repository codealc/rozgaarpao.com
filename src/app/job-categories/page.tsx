import Link from 'next/link'
import styles from './style.module.css'

const categories = [
    { id: 1, title: 'Construction Labor', hindi: 'निर्माण श्रमिक', desc: 'Masons, Helpers, Bar Benders' },
    { id: 2, title: 'Electrician', hindi: 'इलेक्ट्रीशियन', desc: 'Wiring, Maintenance, Installation' },
    { id: 3, title: 'Plumber', hindi: 'प्लंबर', desc: 'Fitting, Repairing, Pipelines' },
    { id: 4, title: 'Carpenter', hindi: 'बढ़ई', desc: 'Furniture, Woodwork, Repair' },
    { id: 5, title: 'Painter', hindi: 'पेंटर', desc: 'Wall Painting, Art work' },
    { id: 6, title: 'Welder', hindi: 'वेल्डर', desc: 'Fabrication, Joining Metals' },
    { id: 7, title: 'Factory Worker', hindi: 'फैक्ट्री वर्कर', desc: 'Machine Operator, Packaging, Loading' },
    { id: 8, title: 'Driver', hindi: 'ड्राइवर', desc: 'Truck, Van, Personal Driver' },
    { id: 9, title: 'Housekeeping', hindi: 'हाउसकीपिंग', desc: 'Cleaning, Maintenance, Helper' },
    { id: 10, title: 'Security Guard', hindi: 'सुरक्षा गार्ड', desc: 'Watchman, ATM Guard, Personal Security' },
    { id: 11, title: 'Cook / Chef', hindi: 'रसोइया', desc: 'Home Cook, Restaurant Chef' },
    { id: 12, title: 'Gardener', hindi: 'माली', desc: 'Planting, Maintenance' },
];

export default function JobCategoriesPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <h1>Explore Job Categories</h1>
                    <p>Find the right job or worker for your needs across various sectors.</p>
                </div>
            </section>

            <div className={styles.jobGrid}>
                {categories.map((cat) => (
                    <Link href={`/find-work?category=${cat.title}`} key={cat.id} className={styles.categoryCard}>
                        <div className={styles.categoryIcon}>🔧</div>
                        <h3 className={styles.categoryTitle}>{cat.title} | {cat.hindi}</h3>
                        <p className={styles.categoryDesc}>{cat.desc}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}
