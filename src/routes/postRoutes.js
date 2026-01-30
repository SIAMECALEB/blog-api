const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// GET /api/posts - Get all posts (public)
router.get('/', (req, res, next) => {
  // Check if user is authenticated (optional for this route)
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    authMiddleware(req, res, next);
  } else {
    next();
  }
}, postController.getAllPosts);

// GET /api/posts/:id - Get single post
router.get('/:id', postController.getPostById);

// POST /api/posts - Create new post (authenticated only)
router.post('/', authMiddleware, postController.createPost);

// PUT /api/posts/:id - Update post (author or admin)
router.put('/:id', authMiddleware, postController.updatePost);

// DELETE /api/posts/:id - Delete post (author or admin)
router.delete('/:id', authMiddleware, postController.deletePost);

module.exports = router;
