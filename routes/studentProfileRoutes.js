const express = require('express');

const router = express.Router();

const StudentProfile =
require('../models/StudentProfile');

/* ================= ADD STUDENT ================= */

router.post('/add', async (req, res) => {

    try {

        const newStudent =
        new StudentProfile(req.body);

        await newStudent.save();

        res.status(201).json({
            message:
            "Student Added Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

/* ================= GET ALL STUDENTS ================= */

router.get('/all', async (req, res) => {

    try {

        const students =
        await StudentProfile.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

/* ================= DELETE STUDENT ================= */

router.delete('/delete/:id', async (req, res) => {

    try {

        await StudentProfile.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message:
            "Student Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

/* ================= UPDATE STUDENT ================= */

router.put('/update/:id', async (req, res) => {

    try {

        await StudentProfile.findByIdAndUpdate(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message:
            "Student Updated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;