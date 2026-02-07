import { Router, Response } from 'express';
import WorkerRequest from '../models/WorkerRequest';
import { protect, authorize, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// @route   POST /api/clients/worker-request
// @desc    Create a worker request
// @access  Public (can be used without login)
router.post('/worker-request', async (req: AuthRequest, res: Response) => {
    try {
        const workerRequest = await WorkerRequest.create({
            ...req.body,
            clientId: req.user?._id // Optional - can be null for guest users
        });

        res.status(201).json({
            success: true,
            message: 'Worker request submitted successfully | अनुरोध सफलतापूर्वक जमा किया गया',
            workerRequest
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error creating worker request',
            error: error.message
        });
    }
});

// @route   GET /api/clients/my-requests
// @desc    Get my worker requests
// @access  Private (Client)
router.get('/my-requests', protect, authorize('client', 'admin'), async (req: AuthRequest, res: Response) => {
    try {
        const requests = await WorkerRequest.find({ clientId: req.user._id })
            .populate('assignedWorkers', 'fullName phone skills rating')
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

// @route   GET /api/clients/requests/:id
// @desc    Get worker request by ID
// @access  Private (Client/Admin)
router.get('/requests/:id', protect, authorize('client', 'admin'), async (req: AuthRequest, res: Response) => {
    try {
        const request = await WorkerRequest.findById(req.params.id)
            .populate('assignedWorkers', 'fullName phone skills rating location');

        if (!request) {
            return res.status(404).json({
                success: false,
                message: 'Request not found'
            });
        }

        // Check ownership
        if (request.clientId?.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this request'
            });
        }

        res.json({
            success: true,
            request
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching request',
            error: error.message
        });
    }
});

export default router;
