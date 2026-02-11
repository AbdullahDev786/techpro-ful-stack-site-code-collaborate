import express from 'express'
import Course from '../models/Course.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 })
    res.json(courses)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// POST create course
router.post('/', auth, async (req, res) => {
  try {
    const { title, shortDescription, description, duration, level, benefits, prerequisites, roadmap, tools } = req.body

    if (!title || !shortDescription) {
      return res.status(400).json({ error: 'Title and shortDescription are required' })
    }

    const course = new Course({
      title,
      shortDescription,
      description,
      duration,
      level,
      benefits: benefits || [],
      prerequisites: prerequisites || [],
      roadmap: roadmap || [],
      tools: tools || []
    })

    await course.save()
    res.status(201).json({ success: true, course })
  } catch (err) {
    console.error('POST /api/courses error:', err)
    res.status(400).json({ error: err.message })
  }
})

// PUT update course
router.put('/:id', auth, async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!course) return res.status(404).json({ error: 'Course not found' })
    res.json({ success: true, course })
  } catch (err) {
    console.error('PUT /api/courses/:id error:', err)
    res.status(400).json({ error: err.message })
  }
})

// DELETE course
router.delete('/:id', auth, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id)
    if (!course) return res.status(404).json({ error: 'Course not found' })
    res.json({ success: true, message: 'Course deleted successfully' })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
