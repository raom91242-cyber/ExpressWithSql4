const Student = require('./student');
const Department = require('./department');

Department.hasMany(Student, {
    foreignKey: 'departmentId',
    as: 'students',
    onDelete: 'CASCADE'
});

Student.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department'
});

module.exports = {
    Student,
    Department
};