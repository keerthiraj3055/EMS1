const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// HR adds employee
router.post('/add', auth, role('HR'), userController.addEmployee);

// HR/Admin lists employees
router.get('/employees', auth, role('HR', 'Admin'), userController.listEmployees);

// HR/Admin deletes employee
router.delete('/employee/:id', auth, role('HR', 'Admin'), userController.deleteEmployee);

module.exports = router;
