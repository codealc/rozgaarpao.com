interface StatsCardProps {
    title: string;
    value: number | string;
    label?: string;
    variant?: 'default' | 'success' | 'warning' | 'danger';
}

export default function StatsCard({ title, value, label, variant = 'default' }: StatsCardProps) {
    return (
        <div className={`stat-card ${variant}`}>
            <h3>{title}</h3>
            <div className="stat-value">{value}</div>
            {label && <div className="stat-label">{label}</div>}
        </div>
    );
}
