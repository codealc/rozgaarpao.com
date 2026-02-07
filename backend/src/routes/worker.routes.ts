import { Router, Response } from 'express';
import Worker from '../models/Worker';
import User from '../models/User';
import { protect, authorize, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// @route   POST /api/workers/register
// @desc    Register as a worker
// @access  Private (Worker role)
router.post('/register', protect, async (req: AuthRequest, res: Response) => {
    try {
        const {
            fullName,
            phone,
            age,
            gender,
            location,
            category,
            skills,
            experience,
            education,
            preferredLocation,
            expectedSalary
        } = req.body;

        // Check if worker profile already exists
        const existingWorker = await Worker.findOne({ userId: req.user._id });

        if (existingWorker) {
            return res.status(400).json({
                success: false,
                message: 'Worker profile already exists'
            });
        }

        // Create worker profile
        const worker = await Worker.create({
            userId: req.user._id,
            fullName,
            phone,
            age,
            gender,
            location,
            category,
            skills,
            experience,
            education,
            preferredLocation,
            expectedSalary
        });

        res.status(201).json({
            success: true,
            message: 'Worker registered successfully | पंजीकरण सफल',
            worker
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error registering worker',
            error: error.message
        });
    }
});

// @route   GET /api/workers
// @desc    Get all approved workers (with filters)
// @access  Public
router.get('/', async (req: AuthRequest, res: Response) => {
    try {
        const { category, city, state, skills, status = 'approved' } = req.query;

        let query: any = { status };

        if (category) query.category = category;
        if (city) query['location.city'] = new RegExp(city as string, 'i');
        if (state) query['location.state'] = new RegExp(state as string, 'i');
        if (skills) query.skills = { $in: (skills as string).split(',') };

        const workers = await Worker.find(query)
            .populate('userId', 'name phone isVerified')
            .sort({ createdAt: -1 })
            .limit(50);

        res.json({
            success: true,
            count: workers.length,
            workers
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching workers',
            error: error.message
        });
    }
});

// @route   GET /api/workers/:id
// @desc    Get worker by ID
// @access  Public
router.get('/:id', async (req: AuthRequest, res: Response) => {
    try {
        const worker = await Worker.findById(req.params.id)
            .populate('userId', 'name phone email isVerified');

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker not found'
            });
        }

        res.json({
            success: true,
            worker
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching worker',
            error: error.message
        });
    }
});

// @route   GET /api/workers/me/profile
// @desc    Get my worker profile
// @access  Private (Worker)
router.get('/me/profile', protect, async (req: AuthRequest, res: Response) => {
    try {
        const worker = await Worker.findOne({ userId: req.user._id })
            .populate('userId', 'name phone email');

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker profile not found'
            });
        }

        res.json({
            success: true,
            worker
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching profile',
            error: error.message
        });
    }
});

// @route   PUT /api/workers/me/profile
// @desc    Update my worker profile
// @access  Private (Worker)
router.put('/me/profile', protect, async (req: AuthRequest, res: Response) => {
    try {
        const worker = await Worker.findOneAndUpdate(
            { userId: req.user._id },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker profile not found'
            });
        }

        res.json({
            success: true,
            message: 'Profile updated successfully',
            worker
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error updating profile',
            error: error.message
        });
    }
});

// @route   DELETE /api/workers/:id
// @desc    Delete worker
// @access  Private (Admin)
router.delete('/:id', protect, authorize('admin'), async (req: AuthRequest, res: Response) => {
    try {
        const worker = await Worker.findByIdAndDelete(req.params.id);

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker not found'
            });
        }

        res.json({
            success: true,
            message: 'Worker deleted successfully'
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error deleting worker',
            error: error.message
        });
    }
});

export default router;
