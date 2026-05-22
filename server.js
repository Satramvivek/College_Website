const express = require('express');

const mongoose = require('mongoose');

const cors = require('cors');

const dotenv = require('dotenv');

const attendanceRoutes =
require('./routes/attendanceRoutes');

const timetableRoutes =
require('./routes/timetableRoutes');

const marksRoutes =
require('./routes/marksRoutes');

const notificationsRoutes =
require('./routes/notificationsRoutes');

const feeRoutes =
require('./routes/feeRoutes');

const studentProfileRoutes =
require('./routes/studentProfileRoutes');

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("MongoDB Connected");

})
.catch((err) => {

    console.log(err);

});

/* ROUTES */

app.use(
    '/api/attendance',
    attendanceRoutes
);

app.use(
    '/api/timetable',
    timetableRoutes
);

app.use(
    '/api/marks',
    marksRoutes
);

app.use(
    '/api/notifications',
    notificationsRoutes
);

app.use(
    '/api/fees',
    feeRoutes
);

app.use(
    '/api/students',
    studentProfileRoutes
);

/* TEST ROUTE */

app.get('/', (req,res)=>{

    res.send("Backend Working");
});

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});