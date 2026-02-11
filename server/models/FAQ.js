import mongoose from 'mongoose'

const FAQSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    category: String,           // optional: categorize FAQs if needed
    order: { type: Number, default: 0 }, // for ordering FAQs
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published'
    }
  },
  { timestamps: true }
)

export default mongoose.model('FAQ', FAQSchema)
