const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const sendOtp = async (phone: string) => {
    const response = await fetch(`${API_URL}/auth/send-otp`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone }),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || 'Failed to send OTP');
    }
    return data;
};

export const verifyOtp = async (phone: string, otp: string, name: string, role: string = 'worker') => {
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, otp, name, role }),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || 'Failed to verify OTP');
    }
    return data;
};

export const registerWorker = async (token: string, workerData: any) => {
    const response = await fetch(`${API_URL}/workers/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(workerData),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || 'Failed to register worker');
    }
    return data;
};
