import mongoose from 'mongoose'

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  shortDescription: {
    type: String,
    required: true
  },

  content: {
    type: String,
    required: true
  },

  coverImage: {
    type: String // URL or filename
  },

  tags: [String],

  isPublished: {
    type: Boolean,
    default: true
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true })

export default mongoose.model('Blog', BlogSchema)
