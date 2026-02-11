import express from 'express'
import Enrollment from '../models/Enrollment.js'
import Course from '../models/Course.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET /api/enrollments - list all
router.get('/', auth, async (req, res) => {
  try {
    const enrollments = await Enrollment.find().populate('course')
    res.json(enrollments)
  } catch (err) {
    console.error('GET /api/enrollments error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/enrollments - create
router.post('/', async (req, res) => {
  try {
    const { courseId, name, email, phone } = req.body
    const course = await Course.findById(courseId)
    if (!course) return res.status(404).json({ error: 'Course not found' })

    const enrollment = new Enrollment({
      course: course._id,
      name,
      email,
      phone,
      status: 'pending'
    })

    await enrollment.save()
    res.status(201).json({ success: true, enrollment })
  } catch (err) {
    console.error('POST /api/enrollments error:', err)
    res.status(500).json({ error: 'Failed to create enrollment' })
  }
})

// PUT /api/enrollments/:id - update
router.put('/:id', auth, async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found' })
    res.json({ success: true, enrollment })
  } catch (err) {
    console.error('PUT /api/enrollments/:id error:', err)
    res.status(500).json({ error: 'Failed to update enrollment' })
  }
})

// DELETE /api/enrollments/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id)
    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found or already deleted' })
    res.json({ success: true, message: 'Enrollment deleted successfully' })
  } catch (err) {
    console.error('DELETE /api/enrollments/:id error:', err)
    res.status(500).json({ error: 'Failed to delete enrollment' })
  }
})

export default router
