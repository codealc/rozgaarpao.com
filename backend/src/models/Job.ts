import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
    title: string;
    titleHindi: string;
    company: string;
    clientId: mongoose.Types.ObjectId;
    location: {
        city: string;
        state: string;
    };
    category: string;
    skillsRequired: string[];
    skillLevel: string;
    salary: {
        min: number;
        max: number;
        period: 'daily' | 'weekly' | 'monthly';
    };
    workersNeeded: number;
    duration: string;
    startDate?: Date;
    description: string;
    requirements?: string;
    status: 'open' | 'filled' | 'closed' | 'cancelled';
    applicants: mongoose.Types.ObjectId[];
    selectedWorkers: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
    {
        title: {
            type: String,
            required: [true, 'Job title is required'],
            trim: true
        },
        titleHindi: {
            type: String,
            trim: true
        },
        company: {
            type: String,
            required: [true, 'Company name is required'],
            trim: true
        },
        clientId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        location: {
            city: {
                type: String,
                required: true
            },
            state: {
                type: String,
                required: true
            }
        },
        category: {
            type: String,
            required: true,
            enum: ['construction', 'factory', 'warehouse', 'domestic', 'driver', 'security', 'other']
        },
        skillsRequired: [{
            type: String,
            required: true
        }],
        skillLevel: {
            type: String,
            required: true,
            enum: ['unskilled', 'semi-skilled', 'skilled', 'highly-skilled']
        },
        salary: {
            min: {
                type: Number,
                required: true
            },
            max: {
                type: Number,
                required: true
            },
            period: {
                type: String,
                enum: ['daily', 'weekly', 'monthly'],
                required: true
            }
        },
        workersNeeded: {
            type: Number,
            required: true,
            min: 1
        },
        duration: {
            type: String,
            required: true,
            enum: ['daily', 'weekly', 'monthly', 'long-term', 'project-based']
        },
        startDate: {
            type: Date
        },
        description: {
            type: String,
            required: true
        },
        requirements: {
            type: String
        },
        status: {
            type: String,
            enum: ['open', 'filled', 'closed', 'cancelled'],
            default: 'open'
        },
        applicants: [{
            type: Schema.Types.ObjectId,
            ref: 'Worker'
        }],
        selectedWorkers: [{
            type: Schema.Types.ObjectId,
            ref: 'Worker'
        }]
    },
    {
        timestamps: true
    }
);

// Indexes for search
jobSchema.index({ category: 1, 'location.city': 1, status: 1 });
jobSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model<IJob>('Job', jobSchema);
