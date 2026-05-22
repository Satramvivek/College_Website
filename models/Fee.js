const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({

    rollNumber:{
        type:String,
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    method:{
        type:String,
        required:true
    },

    status:{
        type:String,
        required:true
    }

});

module.exports =
mongoose.model("Fee", feeSchema);