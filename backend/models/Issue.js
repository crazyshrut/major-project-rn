const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: ['Electrical', 'Water', 'Internet', 'Infrastructure', 'Other'],
    },
    photoUrl: {
        type: String,
        default: '',
    },
    status: {
        type: String,
        enum: ['Open', 'In Progress', 'Resolved'],
        default: 'Open',
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    remarks: {
        type: String,
        default: '',
    }
}, { timestamps: true });

module.exports = mongoose.model('Issue', issueSchema);
