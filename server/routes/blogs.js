import express from 'express'
import Blog from '../models/Blog.js'
import auth from '../middleware/auth.js'

const router = express.Router()

/**
 * GET /api/blogs
 * Public – only published blogs
 */
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true })
      .sort({ createdAt: -1 })

    res.json(blogs)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch blogs' })
  }
})

/**
 * GET /api/blogs/admin
 * Admin – all blogs (published + drafts)
 */
router.get('/admin/all', auth, async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 })
    res.json(blogs)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch blogs' })
  }
})

/**
 * GET /api/blogs/:slug
 */
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug,
      isPublished: true
    })

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' })
    }

    res.json(blog)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch blog' })
  }
})

/**
 * POST /api/blogs
 * Admin – create blog
 */
router.post('/', auth, async (req, res) => {
  try {
    const blog = await Blog.create({
      ...req.body,
      createdBy: req.user.id
    })

    res.status(201).json(blog)
  } catch (err) {
    console.error('BLOG CREATE ERROR:', err)
    res.status(400).json({ error: err.message })
  }
})

/**
 * PUT /api/blogs/:id
 * Admin – update blog
 */
router.put('/:id', auth, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' })
    }

    res.json(blog)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

/**
 * DELETE /api/blogs/:id
 * Admin – delete blog
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id)

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' })
    }

    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete blog' })
  }
})

export default router
