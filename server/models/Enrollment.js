import mongoose from 'mongoose'

const EnrollmentSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },

  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },

  status: {
    type: String,
    enum: ['pending', 'contacted', 'paid', 'enrolled', 'rejected'],
    default: 'pending'
  },

  notes: String
}, { timestamps: true })

export default mongoose.model('Enrollment', EnrollmentSchema)
