import express from 'express'
import Beginner from '../models/Beginners.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET all beginners
router.get('/', async (req, res) => {
  try {
    const items = await Beginner.find().sort({ order: 1, createdAt: -1 })
    res.json(items)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// GET single beginner
router.get('/:id', async (req, res) => {
  try {
    const item = await Beginner.findById(req.params.id)
    if (!item) return res.status(404).json({ error: 'Not found' })
    res.json(item)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// CREATE beginner
router.post('/', auth, async (req, res) => {
  try {
    const beginner = new Beginner(req.body)
    await beginner.save()
    res.status(201).json(beginner)
  } catch (err) {
    console.error('POST /beginners error:', err)
    res.status(400).json({ error: err.message })
  }
})

// UPDATE beginner
router.put('/:id', auth, async (req, res) => {
  try {
    const beginner = await Beginner.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!beginner) return res.status(404).json({ error: 'Not found' })
    res.json(beginner)
  } catch (err) {
    console.error('PUT /beginners error:', err)
    res.status(400).json({ error: err.message })
  }
})

// DELETE beginner
router.delete('/:id', auth, async (req, res) => {
  try {
    const beginner = await Beginner.findByIdAndDelete(req.params.id)
    if (!beginner) return res.status(404).json({ error: 'Not found' })
    res.json({ success: true, message: 'Beginner deleted successfully' })
  } catch (err) {
    console.error('DELETE /beginners error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
