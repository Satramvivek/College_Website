const express = require('express');

const router = express.Router();

const Timetable =
require('../models/Timetable');

/* SAVE TIMETABLE */

router.post('/add', async(req,res)=>{

    try{

        const timetable =
        new Timetable(req.body);

        await timetable.save();

        res.status(201).json({

            message:
            "Timetable Saved Successfully"
        });

    }catch(error){

        res.status(500).json({

            error:error.message
        });
    }

});

/* GET ALL TIMETABLE DATA */

router.get('/all', async(req,res)=>{

    try{

        const data =
        await Timetable.find();

        res.json(data);

    }catch(error){

        res.status(500).json({

            error:error.message
        });
    }

});

module.exports = router;