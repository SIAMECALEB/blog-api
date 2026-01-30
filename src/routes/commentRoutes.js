const express = require('express');
const router = express.Router({ mergeParams: true });
const commentController = require('../controllers/commentController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// GET /api/posts/:postId/comments - Get comments for a post (public)
router.get('/:postId/comments', commentController.getCommentsByPostId);

// POST /api/posts/:postId/comments - Create comment (public)
router.post('/:postId/comments', commentController.createComment);

// PUT /api/comments/:id - Update comment (admin only)
router.put('/:id', authMiddleware, adminMiddleware, commentController.updateComment);

// DELETE /api/comments/:id - Delete comment (admin)
router.delete('/:id', authMiddleware, adminMiddleware, commentController.deleteComment);

module.exports = router;
