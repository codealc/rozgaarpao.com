// Mock OTP service for development
// In production, integrate with MSG91, Twilio, or similar SMS provider

interface OTPStore {
    [phone: string]: {
        otp: string;
        expiresAt: Date;
    };
}

const otpStore: OTPStore = {};

export const generateOTP = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendOTP = async (phone: string): Promise<{ success: boolean; otp?: string }> => {
    const otp = generateOTP();
    const expiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES || '10');

    // Store OTP with expiry
    otpStore[phone] = {
        otp,
        expiresAt: new Date(Date.now() + expiryMinutes * 60 * 1000)
    };

    console.log(`📱 OTP for ${phone}: ${otp} (Valid for ${expiryMinutes} minutes)`);

    // In production, call SMS API here
    // await smsService.send(phone, `Your RozgaarPao OTP is: ${otp}`);

    const isDev = process.env.NODE_ENV !== 'production';

    return {
        success: true,
        otp: isDev ? otp : undefined
    };
};

export const verifyOTP = (phone: string, otp: string): boolean => {
    const storedData = otpStore[phone];

    if (!storedData) {
        return false;
    }

    if (new Date() > storedData.expiresAt) {
        delete otpStore[phone];
        return false;
    }

    if (storedData.otp === otp) {
        delete otpStore[phone];
        return true;
    }

    return false;
};
