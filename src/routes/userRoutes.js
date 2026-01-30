const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// GET /api/users - Get all users (admin only)
router.get('/', authMiddleware, adminMiddleware, userController.getAllUsers);

// GET /api/users/me - Get current user profile
router.get('/me', authMiddleware, userController.getCurrentUser);

// GET /api/users/:id - Get user profile
router.get('/:id', userController.getUserProfile);

// PUT /api/users/:id - Update user profile (user or admin)
router.put('/:id', authMiddleware, userController.updateUserProfile);

// DELETE /api/users/:id - Delete user (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, userController.deleteUser);

module.exports = router;
