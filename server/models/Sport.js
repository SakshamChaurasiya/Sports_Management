const mongoose = require('mongoose');

const sportSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    type: {
        type: String,
        enum: ['Team', 'Individual'],
        required: true,
    },
    minPlayers: {
        type: Number,
        default: 1,
    },
    maxPlayers: {
        type: Number, // For team selection limit
        default: 15,
    },
    description: String,
    icon: String, // URL or icon name
}, { timestamps: true });

module.exports = mongoose.model('Sport', sportSchema);
