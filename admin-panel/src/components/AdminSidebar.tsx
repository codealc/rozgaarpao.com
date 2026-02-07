'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { removeToken } from '@/lib/auth';

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        removeToken();
        router.push('/login');
    };

    const navItems = [
        { href: '/', label: 'Dashboard', icon: '📊' },
        { href: '/workers', label: 'Workers', icon: '👷' },
        { href: '/workers/pending', label: 'Pending Approvals', icon: '⏳' },
        { href: '/jobs', label: 'Jobs', icon: '💼' },
        { href: '/requests', label: 'Worker Requests', icon: '📋' },
        { href: '/users', label: 'Users', icon: '👥' },
    ];

    return (
        <div className="admin-sidebar">
            <div className="sidebar-logo">
                RozgaarPao Admin
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`nav-item ${pathname === item.href ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div style={{ position: 'absolute', bottom: '20px', width: '100%', padding: '0 20px' }}>
                <button
                    onClick={handleLogout}
                    className="nav-item"
                    style={{ width: '100%', background: 'transparent', border: 'none', textAlign: 'left' }}
                >
                    <span className="nav-icon">🚪</span>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}
