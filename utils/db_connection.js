const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('student', 'root', 'mohit', {
    host: 'localhost',
    port: 3307,
    dialect: 'mysql'
});

module.exports = sequelize;





// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//     host: "localhost",
//     port: 3307,
//     user: "root",
//     password: "mohit",
//     database: "student"
// })

// connection.connect((err) => {
//     if (err) {
//         console.log(err);
//         return
//     }
//     console.log('Connection has been created');
// })

// const createStudent = ` Create Table IF NOT EXISTS students (
// id INT Auto_Increment PRIMARY KEY,
// name VARCHAR(100),
// email VARCHAR(100) UNIQUE,
// age INT
// )`;

// connection.query(createStudent);


// module.exports = connection;