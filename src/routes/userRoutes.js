const express = require('express');
const router = express.Router();


const { getUserInfo, deleteUser } = require('../controllers/userController');

router.get('/me', getUserInfo); // ← Ya no usa middleware
router.delete('/me', deleteUser); // ← Ya no usa middleware

module.exports = router;