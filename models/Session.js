import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    therapist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    mood: {
      type: String,
      enum: ['anxious', 'stressed', 'overwhelmed', 'calm', 'motivated'],
      default: 'anxious',
    },
    sessionType: {
      type: String,
      enum: ['one-on-one', 'group-workshop', 'wellness-call', 'text-checkin'],
      default: 'one-on-one',
    },
    sessionDate: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      default: 60, // minutes
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'completed', 'cancelled'],
      default: 'pending',
    },
    notes: String,
    feedbackRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    feedbackComments: String,
  },
  {
    timestamps: true,
  }
);

const Session = mongoose.model('Session', sessionSchema);
export default Session;
