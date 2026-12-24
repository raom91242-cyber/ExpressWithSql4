const Student = require('../models/student');

const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        return res.status(201).json(student);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getStudent = async (req, res) => {
    try {
        const students = await Student.findAll();
        return res.status(200).json(students);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getStudentWithId = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        return res.status(200).json(student);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const putStudentWithid = async (req, res) => {
    try {
        const [updatedCount] = await Student.update(req.body, {
            where: { id: req.params.id }
        });
        if (updatedCount === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        const student = await Student.findByPk(req.params.id);
        return res.status(200).json(student);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const deletedCount = await Student.destroy({
            where: { id: req.params.id }
        });
        if (deletedCount === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        return res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};


module.exports = {
    addStudent,
    getStudent,
    getStudentWithId,
    putStudentWithid,
    deleteStudent
}