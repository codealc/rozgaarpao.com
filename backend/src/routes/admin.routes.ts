import { Router, Response } from 'express';
import Worker from '../models/Worker';
import Job from '../models/Job';
import WorkerRequest from '../models/WorkerRequest';
import User from '../models/User';
import { protect, authorize, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private (Admin)
router.get('/dashboard', async (req: AuthRequest, res: Response) => {
    try {
        const totalWorkers = await Worker.countDocuments();
        const pendingWorkers = await Worker.countDocuments({ status: 'pending' });
        const approvedWorkers = await Worker.countDocuments({ status: 'approved' });

        const totalJobs = await Job.countDocuments();
        const openJobs = await Job.countDocuments({ status: 'open' });

        const totalRequests = await WorkerRequest.countDocuments();
        const pendingRequests = await WorkerRequest.countDocuments({ status: 'pending' });

        const totalUsers = await User.countDocuments();
        const totalClients = await User.countDocuments({ role: 'client' });

        res.json({
            success: true,
            stats: {
                workers: {
                    total: totalWorkers,
                    pending: pendingWorkers,
                    approved: approvedWorkers
                },
                jobs: {
                    total: totalJobs,
                    open: openJobs
                },
                requests: {
                    total: totalRequests,
                    pending: pendingRequests
                },
                users: {
                    total: totalUsers,
                    clients: totalClients
                }
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching dashboard stats',
            error: error.message
        });
    }
});

// @route   GET /api/admin/workers/pending
// @desc    Get all pending workers
// @access  Private (Admin)
router.get('/workers/pending', async (req: AuthRequest, res: Response) => {
    try {
        const workers = await Worker.find({ status: 'pending' })
            .populate('userId', 'name phone email')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: workers.length,
            workers
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching pending workers',
            error: error.message
        });
    }
});

// @route   PUT /api/admin/workers/:id/approve
// @desc    Approve a worker
// @access  Private (Admin)
router.put('/workers/:id/approve', async (req: AuthRequest, res: Response) => {
    try {
        const worker = await Worker.findByIdAndUpdate(
            req.params.id,
            { status: 'approved' },
            { new: true }
        );

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker not found'
            });
        }

        res.json({
            success: true,
            message: 'Worker approved successfully',
            worker
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error approving worker',
            error: error.message
        });
    }
});

// @route   PUT /api/admin/workers/:id/reject
// @desc    Reject a worker
// @access  Private (Admin)
router.put('/workers/:id/reject', async (req: AuthRequest, res: Response) => {
    try {
        const worker = await Worker.findByIdAndUpdate(
            req.params.id,
            { status: 'rejected' },
            { new: true }
        );

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker not found'
            });
        }

        res.json({
            success: true,
            message: 'Worker rejected',
            worker
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error rejecting worker',
            error: error.message
        });
    }
});

// @route   GET /api/admin/requests
// @desc    Get all worker requests
// @access  Private (Admin)
router.get('/requests', async (req: AuthRequest, res: Response) => {
    try {
        const { status } = req.query;
        const query: any = {};

        if (status) query.status = status;

        const requests = await WorkerRequest.find(query)
            .populate('clientId', 'name phone email')
            .populate('assignedWorkers', 'fullName phone skills')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: requests.length,
            requests
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching requests',
            error: error.message
        });
    }
});

// @route   PUT /api/admin/requests/:id/assign
// @desc    Assign workers to a request
// @access  Private (Admin)
router.put('/requests/:id/assign', async (req: AuthRequest, res: Response) => {
    try {
        const { workerIds } = req.body;

        if (!workerIds || !Array.isArray(workerIds)) {
            return res.status(400).json({
                success: false,
                message: 'Worker IDs array is required'
            });
        }

        const request = await WorkerRequest.findByIdAndUpdate(
            req.params.id,
            {
                assignedWorkers: workerIds,
                status: 'processing'
            },
            { new: true }
        ).populate('assignedWorkers', 'fullName phone skills');

        if (!request) {
            return res.status(404).json({
                success: false,
                message: 'Request not found'
            });
        }

        res.json({
            success: true,
            message: 'Workers assigned successfully',
            request
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error assigning workers',
            error: error.message
        });
    }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private (Admin)
router.get('/users', async (req: AuthRequest, res: Response) => {
    try {
        const { role } = req.query;
        const query: any = {};

        if (role) query.role = role;

        const users = await User.find(query)
            .select('-password')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: users.length,
            users
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching users',
            error: error.message
        });
    }
});

export default router;
