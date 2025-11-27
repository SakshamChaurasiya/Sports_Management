const mongoose = require('mongoose');

const trialApplicationSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    trial: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trial',
        required: true,
    },
    status: {
        type: String,
        enum: ['Applied', 'Selected', 'Rejected', 'Pending'],
        default: 'Applied',
    },
    attendance: {
        type: Boolean,
        default: false,
    },
    performanceNotes: String,
}, { timestamps: true });

// Prevent duplicate applications
trialApplicationSchema.index({ student: 1, trial: 1 }, { unique: true });

module.exports = mongoose.model('TrialApplication', trialApplicationSchema);
