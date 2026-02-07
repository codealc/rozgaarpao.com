import mongoose, { Document, Schema } from 'mongoose';

export interface IWorkerRequest extends Document {
    clientId: mongoose.Types.ObjectId;
    companyName: string;
    contactPerson: string;
    phone: string;
    location: string;
    workerType: string;
    skillLevel: string;
    quantity: number;
    duration: string;
    startDate?: Date;
    message?: string;
    status: 'pending' | 'processing' | 'fulfilled' | 'cancelled';
    assignedWorkers: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const workerRequestSchema = new Schema<IWorkerRequest>(
    {
        clientId: {
            type: Schema.Types.ObjectId,
            ref: 'User'
        },
        companyName: {
            type: String,
            required: [true, 'Company name is required'],
            trim: true
        },
        contactPerson: {
            type: String,
            required: [true, 'Contact person is required'],
            trim: true
        },
        phone: {
            type: String,
            required: [true, 'Phone is required'],
            trim: true
        },
        location: {
            type: String,
            required: [true, 'Location is required']
        },
        workerType: {
            type: String,
            required: true,
            enum: ['construction', 'factory', 'warehouse', 'domestic', 'other']
        },
        skillLevel: {
            type: String,
            required: true,
            enum: ['unskilled', 'semi-skilled', 'skilled', 'highly-skilled']
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        duration: {
            type: String,
            required: true,
            enum: ['daily', 'weekly', 'monthly', 'long-term']
        },
        startDate: {
            type: Date
        },
        message: {
            type: String
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'fulfilled', 'cancelled'],
            default: 'pending'
        },
        assignedWorkers: [{
            type: Schema.Types.ObjectId,
            ref: 'Worker'
        }]
    },
    {
        timestamps: true
    }
);

// Indexes
workerRequestSchema.index({ status: 1, createdAt: -1 });
workerRequestSchema.index({ clientId: 1 });

export default mongoose.model<IWorkerRequest>('WorkerRequest', workerRequestSchema);
