const express = require('express');
const router = express.Router();

const { register, login, getProfile } = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { 
    validateUserRegistration,
    validateUserLogin,
    handleValidationErrors 
} = require('../middleware/validation');

// POST /api/auth/register - Register a new user
router.post('/register', 
    validateUserRegistration,
    handleValidationErrors,
    register
);

// POST /api/auth/login - Login user
router.post('/login',
    validateUserLogin,
    handleValidationErrors,
    login
);

// GET /api/auth/profile - Get current user profile (protected route)
router.get('/profile',
    authenticateToken,
    getProfile
);

module.exports = router;