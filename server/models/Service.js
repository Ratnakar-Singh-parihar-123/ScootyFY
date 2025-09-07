const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  scooter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scooter'
  },
  scooterDetails: {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    registrationNumber: { type: String, required: true }
  },
  serviceType: {
    type: String,
    enum: ['regular-maintenance', 'repair', 'emergency', 'inspection', 'custom'],
    required: true
  },
  serviceItems: [{
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true }
  }],
  description: {
    type: String,
    required: true,
    trim: true
  },
  scheduledDate: {
    type: Date,
    required: true
  },
  scheduledTime: {
    type: String,
    required: true
  },
  estimatedCompletionDate: {
    type: Date
  },
  actualCompletionDate: {
    type: Date
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number] }, // [longitude, latitude]
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true }
  },
  serviceCenter: {
    name: { type: String },
    address: { type: String },
    contactNumber: { type: String }
  },
  estimatedCost: {
    type: Number,
    min: 0
  },
  finalCost: {
    type: Number,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'partially_paid', 'refunded'],
    default: 'pending'
  },
  paymentId: {
    type: String
  },
  technician: {
    name: { type: String },
    contactNumber: { type: String },
    notes: { type: String }
  },
  notes: {
    type: String,
    trim: true
  },
  images: [{
    url: { type: String },
    description: { type: String }
  }],
  review: {
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String, trim: true },
    createdAt: { type: Date }
  },
  cancellationReason: {
    type: String,
    trim: true
  },
  cancellationDate: {
    type: Date
  }
}, { timestamps: true });

// Create index for location-based queries
serviceSchema.index({ location: '2dsphere' });

// Create index for date-based queries
serviceSchema.index({ scheduledDate: 1 });

// Create index for user-based queries
serviceSchema.index({ user: 1 });

module.exports = mongoose.model('Service', serviceSchema);