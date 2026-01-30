const prisma = require('../utils/prisma');

// Get all posts (published or all if admin)
exports.getAllPosts = async (req, res) => {
  try {
    const isAdmin = req.userRole === 'ADMIN';
    const posts = await prisma.post.findMany({
      where: isAdmin ? {} : { published: true },
      include: {
        author: {
          select: { id: true, username: true, email: true },
        },
        comments: {
          select: { id: true, content: true, author: true, email: true, createdAt: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single post by ID
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
      include: {
        author: {
          select: { id: true, username: true, email: true },
        },
        comments: {
          select: { id: true, content: true, author: true, email: true, createdAt: true },
        },
      },
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (!post.published && req.userId !== post.authorId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'You do not have permission to view this post' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new post (admin only)
exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: req.userId,
        published: false,
      },
      include: {
        author: {
          select: { id: true, username: true, email: true },
        },
      },
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update post (author or admin only)
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;

    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.authorId !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'You do not have permission to update this post' });
    }

    const updatedPost = await prisma.post.update({
      where: { id: parseInt(id) },
      data: {
        ...(title && { title }),
        ...(content && { content }),
        ...(published !== undefined && { published }),
      },
      include: {
        author: {
          select: { id: true, username: true, email: true },
        },
      },
    });

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete post (author or admin only)
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.authorId !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'You do not have permission to delete this post' });
    }

    await prisma.post.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
