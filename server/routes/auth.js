// import express from 'express'
// import User from '../models/User.js'
// import bcrypt from 'bcryptjs'
// import jwt from 'jsonwebtoken'
// import auth from '../middleware/auth.js'

// const router = express.Router()
// const secret = process.env.JWT_SECRET || 'change_this_secret'

// // POST /api/auth/login
// router.post('/login', async (req, res) => {
//   try {
//     const { username, password } = req.body
//     const user = await User.findOne({ username })
//     if (!user) return res.status(401).json({ error: 'Invalid credentials' })
//     const ok = await bcrypt.compare(password, user.password)
//     if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
//     const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, secret, { expiresIn: '8h' })
//     res.json({ token })
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' })
//   }
// })

// // GET /api/auth/me
// router.get('/me', auth, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select('-password')
//     res.json(user)
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' })
//   }
// })

// export default router
import express from 'express'
import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = express.Router()

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) return res.status(400).json({ error: 'Missing credentials' })
  try {
    const user = await User.findOne({ username })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, username: user.username, role: user.role } })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/auth/me
router.get('/me', async (req, res) => {
  const auth = req.headers.authorization
  if (!auth) return res.status(401).json({ error: 'Unauthorized' })
  const token = auth.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    const user = await User.findById(payload.id).select('-password')
    res.json(user)
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export default router
