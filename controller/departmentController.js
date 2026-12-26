const { Department, Student } = require('../models');

const addDepartment = async (req, res) => {
    try {
        const department = await Department.create(req.body);
        return res.status(201).json(department);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getDepartments = async (req, res) => {
    try {
        const departments = await Department.findAll({
            include: [{ model: Student, as: 'students' }]
        });
        return res.status(200).json(departments);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getDepartmentWithId = async (req, res) => {
    try {
        const department = await Department.findByPk(req.params.id, {
            include: [{ model: Student, as: 'students' }]
        });
        if (!department) {
            return res.status(404).json({ error: 'Department not found' });
        }
        return res.status(200).json(department);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addDepartment,
    getDepartments,
    getDepartmentWithId
};
