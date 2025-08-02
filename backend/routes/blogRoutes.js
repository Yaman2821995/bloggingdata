const express = require('express');
const router = express.Router();

const {
    createBlog,
    getPublicBlogs,
    getBlogById,
    getUserBlogs,
    updateBlog,
    deleteBlog
} = require('../controllers/blogController');

const { authenticateToken } = require('../middleware/auth');
const { validateBlog, handleValidationErrors } = require('../middleware/validation');

// Optional authentication middleware for getBlogById
const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (token) {
            // If token exists, verify it and add user to request
            const jwt = require('jsonwebtoken');
            const User = require('../models/User');
            
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.userId);
            
            if (user) {
                req.user = user;
            }
        }
        
        next();
    } catch (error) {
        // If token verification fails, continue without user (public access)
        next();
    }
};

// GET /api/blogs - Get all published blogs (public)
router.get('/', getPublicBlogs);

// GET /api/blogs/my - Get current user's blogs (protected)
router.get('/my',
    authenticateToken,
    getUserBlogs
);

// GET /api/blogs/:id - Get specific blog by ID (public for published, protected for drafts)
router.get('/:id',
    optionalAuth,
    getBlogById
);

// POST /api/blogs - Create new blog (protected)
router.post('/',
    authenticateToken,
    validateBlog,
    handleValidationErrors,
    createBlog
);

// PUT /api/blogs/:id - Update blog (protected)
router.put('/:id',
    authenticateToken,
    validateBlog,
    handleValidationErrors,
    updateBlog
);

// DELETE /api/blogs/:id - Delete blog (protected)
router.delete('/:id',
    authenticateToken,
    deleteBlog
);

module.exports = router;