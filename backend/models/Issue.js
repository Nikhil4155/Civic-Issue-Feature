const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  ward: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Open', 'Resolved'],
    default: 'Open',
  },
  upvotes: {
    type: Number,
    default: 0,
  },
  verifications: {
    type: Number,
    default: 0,
  },
  disputes: {
    type: Number,
    default: 0,
  },
  images: {
    type: [String],
    default: [],
  },
  location: {
    address: {
      type: String,
      default: '',
    },
    coordinates: {
      latitude: {
        type: Number,
        default: null,
      },
      longitude: {
        type: Number,
        default: null,
      },
    },
  },
  createdBy: {
    userId: {
      type: String,
      default: 'unknown',
    },
    userName: {
      type: String,
      default: 'Unknown',
    },
  },
  emailNotificationSent: {
    type: Boolean,
    default: false,
  },
  reportCount: {
    type: Number,
    default: 0,
  },
  reports: [{
    userId: String,
    reason: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Virtual property to calculate Urgency Score
issueSchema.virtual('urgencyScore').get(function() {
  const ageInDays = (Date.now() - this.createdAt) / (1000 * 60 * 60 * 24);
  const ageScore = Math.min(ageInDays * 0.5, 20);
  
  const score = (this.upvotes * 1) + (this.verifications * 3) - (this.disputes * 3) + ageScore;
  return Math.round(score * 100) / 100; // Round to 2 decimal places
});

// Ensure virtuals are included when converting to JSON
issueSchema.set('toJSON', { virtuals: true });
issueSchema.set('toObject', { virtuals: true });

const Issue = mongoose.model('Issue', issueSchema);

module.exports = Issue;
