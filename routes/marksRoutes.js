const express = require('express');

const router = express.Router();

const Marks = require('../models/Marks');

router.post('/upload', async (req,res)=>{

    try{

        const marks = new Marks(req.body);

        await marks.save();

        res.status(201).json({
            message:"Marks Uploaded Successfully"
        });

    }catch(error){

        res.status(500).json({
            error:error.message
        });
    }

});

module.exports = router;