import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'RozgaarPao Admin Panel',
    description: 'Admin panel for RozgaarPao labor staffing platform',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
