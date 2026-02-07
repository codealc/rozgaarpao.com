import mongoose, { Document, Schema } from 'mongoose';

export interface IWorker extends Document {
    userId: mongoose.Types.ObjectId;
    fullName: string;
    phone: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    location: {
        city: string;
        state: string;
    };
    category: string;
    skills: string[];
    experience: string;
    education?: string;
    preferredLocation?: string;
    expectedSalary?: string;
    profilePhoto?: string;
    documents?: string[];
    rating: number;
    totalJobs: number;
    status: 'pending' | 'approved' | 'rejected' | 'suspended';
    createdAt: Date;
    updatedAt: Date;
}

const workerSchema = new Schema<IWorker>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true
        },
        phone: {
            type: String,
            required: [true, 'Phone is required'],
            trim: true
        },
        age: {
            type: Number,
            required: [true, 'Age is required'],
            min: 18,
            max: 65
        },
        gender: {
            type: String,
            enum: ['male', 'female', 'other'],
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
            required: [true, 'Category is required'],
            enum: ['construction', 'factory', 'warehouse', 'domestic', 'driver', 'security', 'other']
        },
        skills: [{
            type: String,
            required: true
        }],
        experience: {
            type: String,
            required: true,
            enum: ['fresher', '1-2', '3-5', '5+']
        },
        education: {
            type: String,
            enum: ['no-formal', 'primary', 'secondary', 'high-school', 'diploma', 'graduate']
        },
        preferredLocation: {
            type: String
        },
        expectedSalary: {
            type: String
        },
        profilePhoto: {
            type: String
        },
        documents: [{
            type: String
        }],
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },
        totalJobs: {
            type: Number,
            default: 0
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected', 'suspended'],
            default: 'pending'
        }
    },
    {
        timestamps: true
    }
);

// Indexes for search
workerSchema.index({ category: 1, 'location.city': 1, status: 1 });
workerSchema.index({ skills: 1 });
workerSchema.index({ phone: 1 });

export default mongoose.model<IWorker>('Worker', workerSchema);
