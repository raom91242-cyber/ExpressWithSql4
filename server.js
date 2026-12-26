const express = require('express');
const db = require('./utils/db_connection');
const studentRoute = require('./routes/studentRoutes');
const departmentRoute = require('./routes/departmentRoutes');
require('./models');

const app = express();


app.use(express.json());

app.use('/student', studentRoute);
app.use('/department', departmentRoute);

const startServer = async () => {
    try {
        await db.authenticate();
        console.log('Database connection established');
        await db.sync({ alter: true });
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    } catch (error) {
        console.error('Unable to start server:', error);
        process.exitCode = 1;
    }
};

startServer();

