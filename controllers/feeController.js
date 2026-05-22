const Fee = require('../models/Fee');

const StudentProfile =
require('../models/StudentProfile');

/* ================= GET FEES ================= */

const getFees = async (req, res) => {

    try {

        const fees = await Fee.find();

        const mergedData =
        await Promise.all(

            fees.map(async (fee) => {

                const student =
                await StudentProfile.findOne({

                    rollNo: fee.rollNumber
                });

                const balance =
                fee.totalFee - fee.paidAmount;

                return {

                    studentName:
                    student
                    ? student.studentName
                    : "N/A",

                    rollNumber:
                    fee.rollNumber,

                    department:
                    student
                    ? student.branch
                    : "N/A",

                    totalFee:
                    fee.totalFee,

                    paidAmount:
                    fee.paidAmount,

                    balance:

                    balance,

                    status:

                    balance === 0
                    ? "Paid"
                    : "Pending"
                };
            })
        );

        res.status(200).json(
            mergedData
        );

    } catch (error) {

        res.status(500).json({

            message:error.message
        });
    }
};

/* ================= ADD FEE ================= */

const addFee = async (req, res) => {

    try {

        const fee = new Fee(req.body);

        await fee.save();

        res.status(201).json({

            message:
            "Fee Added Successfully"
        });

    } catch (error) {

        res.status(500).json({

            message:error.message
        });
    }
};

/* ================= DELETE FEE ================= */

const deleteFee = async (req, res) => {

    try {

        await Fee.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({

            message:
            "Fee Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({

            message:error.message
        });
    }
};

module.exports = {

    addFee,
    getFees,
    deleteFee
};