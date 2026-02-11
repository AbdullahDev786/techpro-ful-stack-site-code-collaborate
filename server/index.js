// import express from 'express'
// import mongoose from 'mongoose'
// import cors from 'cors'
// import dotenv from 'dotenv'
// import bcrypt from 'bcryptjs'
// import helmet from 'helmet'
// import rateLimit from 'express-rate-limit'
// import morgan from 'morgan'
// import User from './models/User.js'

// dotenv.config()

// const app = express()
// app.use(helmet())
// const FRONTEND = process.env.FRONTEND_URL || process.env.FRONTEND || ''
// app.use(cors({ origin: FRONTEND || true }))
// app.use(express.json())
// app.use(morgan('tiny'))

// // register routes new one
// app.use('/api/blogs', (await import('./routes/blogs.js')).default)
// app.use('/api/faqs', (await import('./routes/faqs.js')).default)
// app.use('/api/enrollments', (await import('./routes/enrollments.js')).default)


// const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 })
// app.use(limiter)

// const PORT = process.env.PORT || 5000

// async function start() {
//   try {
//     await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/practice_db')
//     console.log('Mongo connected')

//     // create default admin if not exists
//     const adminUser = await User.findOne({ username: process.env.ADMIN_USER || 'admin' })
//     if (!adminUser) {
//       const password = process.env.ADMIN_PASS || 'admin'
//       const hash = await bcrypt.hash(password, 10)
//       await User.create({ username: process.env.ADMIN_USER || 'admin', password: hash, role: 'admin' })
//       console.log('Default admin created')
//     }

//     app.use('/api/auth', (await import('./routes/auth.js')).default)
//     app.use('/api/services', (await import('./routes/services.js')).default)
//     app.use('/api/courses', (await import('./routes/courses.js')).default)
//     app.use('/api/team', (await import('./routes/team.js')).default)
//     app.use('/api/beginners', (await import('./routes/beginners.js')).default)

//     // Serve frontend in production (assumes frontend build output at ../dist)
//     if (process.env.NODE_ENV === 'production') {
//       import('path').then(({ default: pathLib }) => {
//         const path = pathLib
//         app.use(express.static(path.join(process.cwd(), '..', 'dist')))
//         app.get('*', (req, res) => res.sendFile(path.join(process.cwd(), '..', 'dist', 'index.html')))
//       })
//     }

//     app.listen(PORT, () => console.log('Server listening on', PORT))
//   } catch (err) {
//     console.error(err)
//     process.exit(1)
//   }
// }

// start()



import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import morgan from 'morgan'
import User from './models/User.js'

dotenv.config()

const app = express()

app.use(helmet())
app.use(cors({ origin: process.env.FRONTEND_URL || true }))
app.use(express.json())
app.use(morgan('tiny'))

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 })
app.use(limiter)

const PORT = process.env.PORT || 5000

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Mongo connected')

    // create default admin
    const adminUser = await User.findOne({ username: process.env.ADMIN_USER || 'admin' })
    if (!adminUser) {
      const hash = await bcrypt.hash(process.env.ADMIN_PASS || 'admin123', 10)
      await User.create({
        username: process.env.ADMIN_USER || 'admin',
        password: hash,
        role: 'admin'
      })
      console.log('Default admin created')
    }

    // ROUTES (after DB connection)
    app.use('/api/auth', (await import('./routes/auth.js')).default)
    app.use('/api/services', (await import('./routes/services.js')).default)
    app.use('/api/courses', (await import('./routes/courses.js')).default)
    app.use('/api/team', (await import('./routes/team.js')).default)

    app.use('/api/blogs', (await import('./routes/blogs.js')).default)
    app.use('/api/faqs', (await import('./routes/faqs.js')).default)
    app.use('/api/enrollments', (await import('./routes/enrollments.js')).default)
    app.use('/api/enrollments', (await import('./routes/enrollments.js')).default)
    app.use('/api/team', (await import('./routes/team.js')).default)
    app.use('/api/faqs', (await import('./routes/faqs.js')).default)
    app.use('/api/beginners', (await import('./routes/beginners.js')).default)




    // ⚠️ Disable until implemented
    // app.use('/api/beginners', (await import('./routes/beginners.js')).default)

    if (process.env.NODE_ENV === 'production') {
      const path = (await import('path')).default
      app.use(express.static(path.join(process.cwd(), '..', 'dist')))
      app.get('*', (_, res) =>
        res.sendFile(path.join(process.cwd(), '..', 'dist', 'index.html'))
      )
    }

    app.listen(PORT, () => console.log(`Server running on ${PORT}`))
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

start()
