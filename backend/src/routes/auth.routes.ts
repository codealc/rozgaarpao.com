import { Router, Request, Response } from 'express';
import User from '../models/User';
import Worker from '../models/Worker';
import { generateToken } from '../utils/jwt';
import { sendOTP, verifyOTP } from '../utils/otp.service';
import { protect, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// @route   POST /api/auth/send-otp
// @desc    Send OTP to phone number
// @access  Public
router.post('/send-otp', async (req: Request, res: Response) => {
    try {
        const { phone } = req.body;

        if (!phone) {
            return res.status(400).json({
                success: false,
                message: 'Phone number is required | फोन नंबर आवश्यक है'
            });
        }

        const result = await sendOTP(phone);

        res.json({
            success: true,
            message: 'OTP sent successfully | OTP सफलतापूर्वक भेजा गया',
            ...(process.env.NODE_ENV !== 'production' && { otp: result.otp })
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error sending OTP',
            error: error.message
        });
    }
});

// @route   POST /api/auth/verify-otp
// @desc    Verify OTP and login/register user
// @access  Public
router.post('/verify-otp', async (req: Request, res: Response) => {
    try {
        const { phone, otp, name, role } = req.body;

        if (!phone || !otp) {
            return res.status(400).json({
                success: false,
                message: 'Phone and OTP are required'
            });
        }

        // Verify OTP
        const isValid = verifyOTP(phone, otp);

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired OTP | अमान्य या समाप्त OTP'
            });
        }

        // Check if user exists
        let user = await User.findOne({ phone });

        if (!user) {
            // Register new user
            if (!name) {
                return res.status(400).json({
                    success: false,
                    message: 'Name is required for registration'
                });
            }

            user = await User.create({
                name,
                phone,
                role: role || 'worker',
                isVerified: true
            });
        }

        // Generate token
        const token = generateToken(user);

        res.json({
            success: true,
            message: 'Login successful | लॉगिन सफल',
            token,
            user: {
                id: user._id,
                name: user.name,
                phone: user.phone,
                role: user.role,
                isVerified: user.isVerified
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error verifying OTP',
            error: error.message
        });
    }
});

// @route   POST /api/auth/register
// @desc    Register new user (alternative to OTP)
// @access  Public
router.post('/register', async (req: Request, res: Response) => {
    try {
        const { name, phone, email, password, role } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Name and phone are required'
            });
        }

        // Check if user exists
        const existingUser = await User.findOne({ phone });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists with this phone number'
            });
        }

        // Create user
        const user = await User.create({
            name,
            phone,
            email,
            password,
            role: role || 'worker'
        });

        // Generate token
        const token = generateToken(user);

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                role: user.role
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error registering user',
            error: error.message
        });
    }
});

// @route   POST /api/auth/login
// @desc    Login with phone/email and password
// @access  Public
router.post('/login', async (req: Request, res: Response) => {
    try {
        const { phone, email, password } = req.body;

        if ((!phone && !email) || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide phone/email and password'
            });
        }

        // Find user
        const user = await User.findOne({
            $or: [{ phone }, { email }]
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check password
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Generate token
        const token = generateToken(user);

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                role: user.role
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error logging in',
            error: error.message
        });
    }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', protect, async (req: AuthRequest, res: Response) => {
    try {
        res.json({
            success: true,
            user: req.user
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching user',
            error: error.message
        });
    }
});

export default router;
