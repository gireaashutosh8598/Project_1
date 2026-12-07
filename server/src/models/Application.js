import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({ 
  body: { type: String, required: true, trim: true }, 
  createdAt: { type: Date, default: Date.now } }
  ,{ _id: true });

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  location: { type: String, trim: true, default: '' },
  status: { type: String, enum: ['Applied', 'Interviewing', 'Offer', 'Rejected', 'Wishlist'], default: 'Applied' },
  appliedDate: { type: Date, default: Date.now },
  jobUrl: { type: String, trim: true, default: '' },
  salary: { type: String, trim: true, default: '' },
  contact: { type: String, trim: true, default: '' },
  notes: [noteSchema],
  customFields: { type: Map, of: String, default: {} }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);