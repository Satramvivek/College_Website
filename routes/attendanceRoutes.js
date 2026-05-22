const express = require('express');

const router = express.Router();

const Attendance = require('../models/Attendance');

router.post('/mark', async (req, res) => {

    try {

        const attendance = new Attendance({

            studentId: req.body.studentId,

            studentName: req.body.studentName,

            subject: req.body.subject,

            class: req.body.class,

            status: req.body.status
        });

        const savedData = await attendance.save();

        console.log(savedData);

        res.status(201).json({

            message: "Attendance Marked Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            error: error.message
        });
    }

});

module.exports = router;