const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  scooter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scooter',
    required: true
  },
  renter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  rentalType: {
    type: String,
    enum: ['hourly', 'daily', 'weekly'],
    required: true
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  securityDeposit: {
    type: Number,
    default: 0,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled', 'disputed'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'partially_paid', 'refunded', 'failed'],
    default: 'pending'
  },
  paymentId: {
    type: String
  },
  pickupLocation: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number] }, // [longitude, latitude]
    address: { type: String }
  },
  dropoffLocation: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number] }, // [longitude, latitude]
    address: { type: String }
  },
  actualPickupTime: {
    type: Date
  },
  actualDropoffTime: {
    type: Date
  },
  additionalCharges: [{
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    reason: { type: String }
  }],
  notes: {
    type: String,
    trim: true
  },
  cancellationReason: {
    type: String,
    trim: true
  },
  cancellationDate: {
    type: Date
  },
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  review: {
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String, trim: true },
    createdAt: { type: Date }
  }
}, { timestamps: true });

// Create index for location-based queries
rentalSchema.index({ pickupLocation: '2dsphere', dropoffLocation: '2dsphere' });

// Create index for date-based queries
rentalSchema.index({ startDate: 1, endDate: 1 });

// Create index for user-based queries
rentalSchema.index({ renter: 1, owner: 1 });

module.exports = mongoose.model('Rental', rentalSchema);