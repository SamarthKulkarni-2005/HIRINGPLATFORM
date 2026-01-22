import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  email: {
    type: String,
    required: true
  },
  resume: {
    filename: String,
    path: String,
    uploadedAt: Date
  },
  extractedData: {
    skills: [String],
    education: [String],
    experience: [String],
    certifications: [String],
    projects: [String]
  },
  resumeImprovements: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Student = mongoose.model('Student', studentSchema);

export default Student;
