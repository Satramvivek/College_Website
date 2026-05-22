const mongoose = require('mongoose');

const TimetableSchema = new mongoose.Schema({

    subject:{
        type:String,
        required:true
    },

    faculty:{
        type:String,
        required:true
    },

    className:{
        type:String,
        required:true
    },

    day:{
        type:String,
        required:true
    },

    time:{
        type:String,
        required:true
    }

},{timestamps:true});

module.exports = mongoose.model(
    'Timetable',
    TimetableSchema
);