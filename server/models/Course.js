import mongoose from 'mongoose'

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  shortDescription: { type: String, required: true },
  description: String,
  duration: String,
  level: String,
  benefits: [String],
  prerequisites: [String],
  roadmap: [String],
  tools: [String]
}, { timestamps: true })

export default mongoose.model('Course', CourseSchema)
