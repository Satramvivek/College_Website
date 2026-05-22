const mongoose = require('mongoose');

const AttendanceSchema =
new mongoose.Schema({

    studentId:{
        type:String,
        required:true
    },

    studentName:{
        type:String,
        required:true
    },

    date:{
        type:Date,
        default:Date.now
    },

    status:{
        type:String,
        enum:['Present','Absent'],
        required:true
    },

    subject:{
        type:String,
        required:true
    },

    class:{
        type:String,
        required:true
    }

},{timestamps:true});

module.exports =
mongoose.model(
    'Attendance',
    AttendanceSchema
);