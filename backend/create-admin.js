// Script to create admin user
const API_URL = 'http://localhost:5000';

async function createAdminUser() {
    try {
        console.log('Creating admin user...');

        const response = await fetch(`${API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Admin User',
                phone: '+919876543210',
                email: 'admin@rozgaarpao.com',
                password: 'admin123',
                role: 'admin'
            })
        });

        const data = await response.json();

        if (data.success) {
            console.log('✅ Admin user created successfully!');
            console.log('Login credentials:');
            console.log('  Phone: +919876543210');
            console.log('  Password: admin123');
            console.log('\nToken:', data.token);
        } else {
            console.log('❌ Error:', data.message);

            // Try logging in if user already exists
            if (data.message.includes('already exists')) {
                console.log('\nUser already exists. Testing login...');
                await testLogin();
            }
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
}

async function testLogin() {
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phone: '+919876543210',
                password: 'admin123'
            })
        });

        const data = await response.json();

        if (data.success) {
            console.log('✅ Login successful!');
            console.log('User:', data.user);
            console.log('Token:', data.token);
        } else {
            console.log('❌ Login failed:', data.message);
        }
    } catch (error) {
        console.error('Login error:', error.message);
    }
}

createAdminUser();
