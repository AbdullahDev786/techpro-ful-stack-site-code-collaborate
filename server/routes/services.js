// import express from 'express'
// import Service from '../models/Service.js'
// import auth from '../middleware/auth.js'
// import admin from '../middleware/admin.js'

// const router = express.Router()

// /* =======================
//    PUBLIC ROUTES
// ======================= */

// // Get all active services (for frontend)
// router.get('/', async (req, res) => {
//   try {
//     const services = await Service.find({ isActive: true })
//       .sort({ order: 1 })
//     res.json(services)
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch services' })
//   }
// })

// // Get single service by slug
// router.get('/:slug', async (req, res) => {
//   try {
//     const service = await Service.findOne({ slug: req.params.slug })
//     if (!service) return res.status(404).json({ error: 'Service not found' })
//     res.json(service)
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch service' })
//   }
// })

// /* =======================
//    ADMIN ROUTES
// ======================= */

// // Create service
// router.post('/', auth, admin, async (req, res) => {
//   try {
//     const service = new Service(req.body)
//     await service.save()
//     res.status(201).json(service)
//   } catch (err) {
//     res.status(400).json({ error: err.message })
//   }
// })

// // Update ANY field (full control)
// router.put('/:id', auth, admin, async (req, res) => {
//   try {
//     const updated = await Service.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     )

//     if (!updated) {
//       return res.status(404).json({ error: 'Service not found' })
//     }

//     res.json(updated)
//   } catch (err) {
//     res.status(400).json({ error: err.message })
//   }
// })

// // Delete service
// router.delete('/:id', auth, admin, async (req, res) => {
//   try {
//     const deleted = await Service.findByIdAndDelete(req.params.id)
//     if (!deleted) {
//       return res.status(404).json({ error: 'Service not found' })
//     }
//     res.json({ message: 'Service deleted successfully' })
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to delete service' })
//   }
// })

// export default router


import express from 'express'
import Service from '../models/Service.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// GET /api/services - list all active services
router.get('/', async (req, res) => {
  try {
    const items = await Service.find({ isActive: true }).sort({ order: 1, createdAt: -1 })
    res.json(items)
  } catch (err) {
    console.error('GET /services error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/services/all - list all services (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const items = await Service.find().sort({ order: 1, createdAt: -1 })
    res.json(items)
  } catch (err) {
    console.error('GET /services/all error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/services - create a new service
router.post('/', auth, async (req, res) => {
  try {
    const { title, shortDescription, description, image, features, tools, order, status, images } = req.body

    if (!title || !shortDescription) {
      return res.status(400).json({ error: 'Title and shortDescription are required.' })
    }

    const service = new Service({
      title,
      shortDescription,
      description,
      image,
      features: features || [],
      tools: tools || [],
      order: order || 0,
      status: status || 'published',
      images: images || []
    })

    await service.save()
    res.status(201).json(service)
  } catch (err) {
    console.error('POST /services error:', err)
    res.status(400).json({ error: 'Failed to create service' })
  }
})

// GET /api/services/:id - get single service
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
    if (!service) return res.status(404).json({ error: 'Service not found' })
    res.json(service)
  } catch (err) {
    console.error('GET /services/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// PUT /api/services/:id - update a service
router.put('/:id', auth, async (req, res) => {
  try {
    const updates = req.body
    const service = await Service.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
    if (!service) return res.status(404).json({ error: 'Service not found' })
    res.json(service)
  } catch (err) {
    console.error('PUT /services/:id error:', err)
    res.status(400).json({ error: 'Failed to update service' })
  }
})

// DELETE /api/services/:id - delete a service
router.delete('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id)
    if (!service) return res.status(404).json({ error: 'Service not found' })
    res.json({ success: true, message: 'Service deleted successfully' })
  } catch (err) {
    console.error('DELETE /services/:id error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
