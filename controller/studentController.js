const { Student, Department } = require('../models');

const validateDepartment = async (departmentId) => {
    if (!departmentId) {
        return null;
    }
    return Department.findByPk(departmentId);
};

const addStudent = async (req, res) => {
    try {
        const department = await validateDepartment(req.body.departmentId);
        if (!department) {
            return res.status(400).json({ error: 'A valid departmentId is required' });
        }

        const student = await Student.create(req.body);
        return res.status(201).json(await Student.findByPk(student.id, {
            include: [{ model: Department, as: 'department' }]
        }));
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getStudent = async (req, res) => {
    try {
        const students = await Student.findAll({
            include: [{ model: Department, as: 'department' }]
        });
        return res.status(200).json(students);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getStudentWithId = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id, {
            include: [{ model: Department, as: 'department' }]
        });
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
        if (req.body.departmentId) {
            const department = await validateDepartment(req.body.departmentId);
            if (!department) {
                return res.status(400).json({ error: 'A valid departmentId is required' });
            }
        }

        const [updatedCount] = await Student.update(req.body, {
            where: { id: req.params.id }
        });
        if (updatedCount === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        const student = await Student.findByPk(req.params.id, {
            include: [{ model: Department, as: 'department' }]
        });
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
};
