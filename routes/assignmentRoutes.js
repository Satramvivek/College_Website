const express = require('express');

const router = express.Router();

const Assignment =
require('../models/Assignment');

router.post('/add', async(req,res)=>{

    try{

        const assignment =
        new Assignment(req.body);

        await assignment.save();

        res.status(201).json({

            message:
            "Assignment Uploaded Successfully"
        });

    }catch(error){

        res.status(500).json({

            error:error.message
        });
    }

});

module.exports = router;