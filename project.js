const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    technologies: [String],
    imageUrl: String,
    githubUrl: String,
    liveUrl: String,
    category: {
        type: String,
        enum: ['fullstack', 'frontend', 'backend', 'cloud'],
        default: 'fullstack'
    },
    featured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Project', projectSchema);