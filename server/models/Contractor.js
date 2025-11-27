const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    description: String,
    status: {
        type: String,
        enum: ['Pending', 'Accepted', 'Rejected'],
        default: 'Pending',
    },
}, { timestamps: true });

const contractorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    serviceType: {
        type: String, // Tent, Sound, Lighting, etc.
        required: true,
    },
    contactPerson: String,
    phone: String,
    email: String,
    address: String,
    quotations: [quotationSchema],
}, { timestamps: true });

module.exports = mongoose.model('Contractor', contractorSchema);
