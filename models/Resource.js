import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    topic: {
      type: String,
      enum: ['stress', 'exams', 'anxiety', 'depression'],
      default: 'stress',
    },
    category: {
      type: String,
      enum: ['article', 'video', 'guide', 'tool', 'book'],
      required: true,
    },
    causes: String,
    solutions: String,
    tips: String,
    imageUrl: String,
    url: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tags: [String],
    isPublished: {
      type: Boolean,
      default: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Resource = mongoose.model('Resource', resourceSchema);
export default Resource;
