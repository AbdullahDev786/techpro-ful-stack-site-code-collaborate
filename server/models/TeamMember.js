import mongoose from 'mongoose'

// Sub-schema for projects
const ProjectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    liveUrl: String,      // Optional live link
    images: [String],     // Array of image URLs
    video: String         // Optional video URL
  },
  { _id: false }          // Prevent separate _id for each project
)

const TeamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true, lowercase: true },

    role: String,             // Role or designation
    profileImage: String,     // Profile picture URL
    shortBio: String,         // Short bio (display in cards)
    fullBio: String,          // Full detailed bio (display on profile page)
    skills: [String],         // Array of skills
    expertise: String,        // Key expertise area
    projects: [ProjectSchema],// Projects or internships

    socialLinks: {            // Optional social links
      linkedin: String,
      github: String,
      portfolio: String
    },

    type: {                   // Team member or intern
      type: String,
      enum: ['team', 'intern'],
      default: 'team'
    },

    status: {                 // Draft or published
      type: String,
      enum: ['draft', 'published'],
      default: 'published'
    },

    order: { type: Number, default: 0 } // Optional ordering for display
  },
  { timestamps: true }
)

export default mongoose.model('TeamMember', TeamMemberSchema)
