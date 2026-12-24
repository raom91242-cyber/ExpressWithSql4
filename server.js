const express = require('express');
const mysql = require('mysql2');
const db = require('./utils/db_connection');
const studentRoute = require('./routes/studentRoutes');

const app = express();


app.use(express.json());

app.use('/student', studentRoute);


app.listen(3000, () => {
    console.log("Server is running");
})