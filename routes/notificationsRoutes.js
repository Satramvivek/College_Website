const express = require('express');

const router = express.Router();

const Notification =
require('../models/Notifications');

router.post('/add', async(req,res)=>{

    try{

        const notification =
        new Notification(req.body);

        await notification.save();

        res.status(201).json({

            message:
            "Notification Sent Successfully"
        });

    }catch(error){

        res.status(500).json({

            error:error.message
        });
    }

});

module.exports = router;