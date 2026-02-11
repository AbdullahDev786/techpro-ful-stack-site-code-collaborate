import mongoose from 'mongoose'

// Optional structure for projects/resources beginners may have
const ResourceSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    link: String,      // URL to resource
    type: String       // video, pdf, link, etc.
  },
  { _id: false }
)

const BeginnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true, lowercase: true },
    shortDescription: String,
    fullDescription: String,
    image: String, // profile picture or representative image
    skills: [String],
    expertise: String, // primary area of learning
    resources: [ResourceSchema], // optional linked resources
    socialLinks: {
      linkedin: String,
      github: String,
      portfolio: String
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published'
    },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
)

export default mongoose.model('Beginner', BeginnerSchema)
