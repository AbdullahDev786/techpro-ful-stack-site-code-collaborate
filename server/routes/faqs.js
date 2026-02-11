import express from 'express'
import FAQ from '../models/FAQ.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET /api/faqs - list all FAQs
router.get('/', async (req, res) => {
  try {
    const faqs = await FAQ.find().sort({ order: 1, createdAt: -1 })
    res.json(faqs)
  } catch (err) {
    console.error('GET /api/faqs error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/faqs/:id - get a single FAQ
router.get('/:id', async (req, res) => {
  try {
    const faq = await FAQ.findById(req.params.id)
    if (!faq) return res.status(404).json({ error: 'FAQ not found' })
    res.json(faq)
  } catch (err) {
    console.error('GET /api/faqs/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/faqs - create a new FAQ
router.post('/', auth, async (req, res) => {
  try {
    const faq = new FAQ(req.body)
    await faq.save()
    res.status(201).json(faq)
  } catch (err) {
    console.error('POST /api/faqs error:', err)
    res.status(400).json({ error: err.message })
  }
})

// PUT /api/faqs/:id - update an FAQ
router.put('/:id', auth, async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!faq) return res.status(404).json({ error: 'FAQ not found' })
    res.json(faq)
  } catch (err) {
    console.error('PUT /api/faqs/:id error:', err)
    res.status(400).json({ error: err.message })
  }
})

// DELETE /api/faqs/:id - delete an FAQ
router.delete('/:id', auth, async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndDelete(req.params.id)
    if (!faq) return res.status(404).json({ error: 'FAQ not found' })
    res.json({ success: true, message: 'FAQ deleted successfully' })
  } catch (err) {
    console.error('DELETE /api/faqs/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
