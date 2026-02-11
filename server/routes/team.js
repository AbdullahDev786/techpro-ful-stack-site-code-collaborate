import express from 'express'
import TeamMember from '../models/TeamMember.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET all team members/interns
// Optionally filter by type (team/intern) or status (published/draft)
router.get('/', async (req, res) => {
  try {
    const { type, status } = req.query
    const filter = {}
    if (type) filter.type = type
    if (status) filter.status = status

    const members = await TeamMember.find(filter).sort({ order: 1, createdAt: -1 })
    res.json(members)
  } catch (err) {
    console.error('GET /api/team error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET a single team member by ID
router.get('/:id', async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id)
    if (!member) return res.status(404).json({ error: 'Not found' })
    res.json(member)
  } catch (err) {
    console.error('GET /api/team/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// CREATE a team member (Admin only)
router.post('/', auth, async (req, res) => {
  try {
    const member = new TeamMember(req.body)
    await member.save()
    res.status(201).json(member)
  } catch (err) {
    console.error('POST /api/team error:', err)
    res.status(400).json({ error: err.message })
  }
})

// UPDATE a team member (Admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!member) return res.status(404).json({ error: 'Not found' })
    res.json(member)
  } catch (err) {
    console.error('PUT /api/team/:id error:', err)
    res.status(400).json({ error: err.message })
  }
})

// DELETE a team member (Admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndDelete(req.params.id)
    if (!member) return res.status(404).json({ error: 'Not found' })
    res.json({ success: true, message: 'Team member deleted successfully' })
  } catch (err) {
    console.error('DELETE /api/team/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
