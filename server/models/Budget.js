const mongoose = require('mongoose');

const budgetItemSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    remarks: String,
});

const budgetSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true,
        unique: true,
    },
    items: [budgetItemSchema],
    totalAmount: {
        type: Number,
        required: true,
        default: 0,
    },
    status: {
        type: String,
        enum: ['Draft', 'Pending Approval', 'Approved', 'Rejected'],
        default: 'Draft',
    },
    approver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    approvalDate: Date,
    comments: String,
}, { timestamps: true });

// Calculate total before saving
budgetSchema.pre('save', function (next) {
    if (this.items) {
        this.totalAmount = this.items.reduce((acc, item) => acc + item.amount, 0);
    }
    next();
});

module.exports = mongoose.model('Budget', budgetSchema);
