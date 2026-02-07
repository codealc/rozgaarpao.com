import { Router, Response } from 'express';
import Job from '../models/Job';
import Worker from '../models/Worker';
import { protect, authorize, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// @route   POST /api/jobs
// @desc    Create a new job posting
// @access  Private (Client/Admin)
router.post('/', protect, authorize('client', 'admin'), async (req: AuthRequest, res: Response) => {
    try {
        const job = await Job.create({
            ...req.body,
            clientId: req.user._id,
            status: 'open' // ensure frontend-visible
        });

        res.status(201).json({
            success: true,
            message: 'Job posted successfully',
            job
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error creating job',
            error: error.message
        });
    }
});

// @route   GET /api/jobs
// @desc    Get all jobs (with filters)
// @access  Public
router.get('/', async (req: AuthRequest, res: Response) => {
    try {
        const { category, city, state, status = 'open', skillLevel } = req.query;

        let query: any = { status };

        if (category) query.category = category;
        if (city) query['location.city'] = new RegExp(city as string, 'i');
        if (state) query['location.state'] = new RegExp(state as string, 'i');
        if (skillLevel) query.skillLevel = skillLevel;

        const jobs = await Job.find(query)
            .populate('clientId', 'name phone')
            .sort({ createdAt: -1 })
            .limit(50);

        res.json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching jobs',
            error: error.message
        });
    }
});

// @route   GET /api/jobs/:id
// @desc    Get job by ID
// @access  Public
router.get('/:id', async (req: AuthRequest, res: Response) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate('clientId', 'name phone email')
            .populate('applicants', 'fullName phone skills rating')
            .populate('selectedWorkers', 'fullName phone skills');

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        res.json({
            success: true,
            job
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching job',
            error: error.message
        });
    }
});

// @route   POST /api/jobs/:id/apply
// @desc    Apply for a job
// @access  Private (Worker)
router.post('/:id/apply', protect, async (req: AuthRequest, res: Response) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        if (job.status !== 'open') {
            return res.status(400).json({
                success: false,
                message: 'Job is not open for applications'
            });
        }

        // Get worker profile
        const worker = await Worker.findOne({ userId: req.user._id });

        if (!worker) {
            return res.status(404).json({
                success: false,
                message: 'Worker profile not found. Please complete your profile first.'
            });
        }

        if (worker.status !== 'approved') {
            return res.status(400).json({
                success: false,
                message: 'Your worker profile is not approved yet'
            });
        }

        // Check if already applied
        if (job.applicants.includes(worker._id)) {
            return res.status(400).json({
                success: false,
                message: 'You have already applied for this job'
            });
        }

        // Add to applicants
        job.applicants.push(worker._id);
        await job.save();

        res.json({
            success: true,
            message: 'Application submitted successfully | आवेदन सफलतापूर्वक जमा किया गया'
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error applying for job',
            error: error.message
        });
    }
});

// @route   PUT /api/jobs/:id
// @desc    Update job
// @access  Private (Client/Admin - own jobs only)
router.put('/:id', protect, async (req: AuthRequest, res: Response) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Check ownership
        if (job.clientId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this job'
            });
        }

        job = await Job.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Job updated successfully',
            job
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error updating job',
            error: error.message
        });
    }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete job
// @access  Private (Client/Admin - own jobs only)
router.delete('/:id', protect, async (req: AuthRequest, res: Response) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Check ownership
        if (job.clientId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this job'
            });
        }

        await Job.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Job deleted successfully'
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error deleting job',
            error: error.message
        });
    }
});

export default router;
