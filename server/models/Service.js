// import mongoose from 'mongoose'
// import slugify from 'slugify'

// const ServiceSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//     trim: true
//   },

//   slug: {
//     type: String,
//     unique: true
//   },

//   shortDescription: {
//     type: String,
//     required: true,
//     maxlength: 200
//   },

//   description: {
//     type: String
//   },

//   image: {
//     type: String // URL or path
//   },

//   features: [{
//     type: String
//   }],

//   tools: [{
//     type: String
//   }],

//   isActive: {
//     type: Boolean,
//     default: true
//   },

//   order: {
//     type: Number,
//     default: 0
//   }
// }, { timestamps: true })

// // Auto-generate slug
// ServiceSchema.pre('save', function (next) {
//   if (this.isModified('title')) {
//     this.slug = slugify(this.title, { lower: true, strict: true })
//   }
//   next()
// })

// export default mongoose.model('Service', ServiceSchema)


import mongoose from 'mongoose'
import slugify from 'slugify'

const ServiceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  slug: {
    type: String,
    unique: true
  },

  shortDescription: {
    type: String,
    required: true,
    maxlength: 200
  },

  description: {
    type: String
  },

  images: {
    type: [String], // Now allows multiple images for the service
    default: []
  },

  features: [{
    type: String
  }],

  tools: [{
    type: String
  }],

  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'published'
  },

  order: {
    type: Number,
    default: 0
  }
}, { timestamps: true })

// Auto-generate slug from title
ServiceSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true })
  }
  next()
})

export default mongoose.model('Service', ServiceSchema)
