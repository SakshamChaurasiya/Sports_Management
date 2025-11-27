const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    purpose: String,
    expectedAudience: Number,
    coordinator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    venue: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Declined', 'Completed'],
        default: 'Pending',
    },
    discussionNotes: String, // For recording verbal discussion
    finalReport: String, // URL to file
    media: [String], // URLs to photos/videos
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
