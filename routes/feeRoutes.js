const express = require('express');

const router = express.Router();

const {
    addFee,
    getFees,
    deleteFee
} = require('../controllers/feeController');

/* ================= ROUTES ================= */

router.post(
    '/add',
    addFee
);

router.get(
    '/',
    getFees
);

router.delete(
    '/:id',
    deleteFee
);

module.exports = router;