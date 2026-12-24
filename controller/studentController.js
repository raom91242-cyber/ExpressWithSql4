const db = require('../utils/db_connection');

const addStudent = (req, res) => {
    const { name } = req.body;
    const { email, age } = req.body;

    const insertQuery = `INSERT INTO students (name , email , age) VALUES (? ,? ,?)`;

    db.execute(insertQuery, [name, email, age], (err) => {
        if (err) {
            return res.status(500).send(err.message);

        }
        return res.status(200).send("Student Added Successfully");
    })
}


const getStudent = (req, res) => {
    const sql = `Select * from students`;

    db.execute(sql, (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        return res.status(200).json(result);
    })
}


const getStudentWithId = (req, res) => {
    const { id } = req.params;

    const sql = `Select * from students where id = ?`;

    db.execute(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.json(result);
    })

}

const putStudentWithid = (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const updateQuery = `UPDATE students SET name = ? , email = ? where id = ?`;

    db.execute(updateQuery, [name, email, id], (err, result) => {
        if (err) {
            return res.status(500).send(err.message)
        }
        if (result.affectedRows === 0) {
            return res.status(404).send("Student not found");
        }
        res.status(200).send("Student updated Successfully")
    })
}

const deleteStudent = (req, res) => {
    const { id } = req.params;

    const deleteQuery = `DELETE from students where id = ?`;

    db.execute(deleteQuery, [id], (err, result) => {
        if (err) {
            return res.status(500).send(err.message)
        }
        if (result.affectedRows === 0) {
            return res.status(404).send("Student not found");
        }
        res.status(200).send("Student deleted Successfully")
    })
}


module.exports = {
    addStudent,
    getStudent,
    getStudentWithId,
    putStudentWithid,
    deleteStudent
}