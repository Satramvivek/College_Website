const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({

    studentName: {
        type: String,
        required: true
    },

    rollNo: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    fee: {
        type: Number,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    cgpa: {
        type: Number,
        required: true
    },

    branch: {
        type: String,
        required: true
    }

});

module.exports =
mongoose.model(
    'StudentProfile',
    studentProfileSchema
);