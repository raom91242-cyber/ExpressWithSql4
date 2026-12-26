const express = require('express');
const router = express.Router();
const departmentController = require('../controller/departmentController');

router.post('/', departmentController.addDepartment);
router.get('/', departmentController.getDepartments);
router.get('/:id', departmentController.getDepartmentWithId);

module.exports = router;
