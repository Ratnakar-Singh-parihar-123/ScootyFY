const mongoose = require('mongoose');

const scooterSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  rentalPrices: {
    hourly: { type: Number, default: 0 },
    daily: { type: Number, default: 0 },
    weekly: { type: Number, default: 0 }
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true }
  },
  images: [{
    url: { type: String, required: true },
    isMain: { type: Boolean, default: false }
  }],
  features: [{
    type: String,
    trim: true
  }],
  condition: {
    type: String,
    enum: ['New', 'Like New', 'Good', 'Fair', 'Poor'],
    required: true
  },
  mileage: {
    type: Number,
    default: 0
  },
  engineCapacity: {
    type: String,
    trim: true
  },
  fuelType: {
    type: String,
    enum: ['Petrol', 'Electric', 'Hybrid', 'Other'],
    default: 'Petrol'
  },
  registrationNumber: {
    type: String,
    trim: true
  },
  documents: [{
    type: { type: String, required: true },
    url: { type: String, required: true },
    verified: { type: Boolean, default: false }
  }],
  availability: {
    forSale: { type: Boolean, default: false },
    forRent: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
    unavailableDates: [{
      startDate: { type: Date },
      endDate: { type: Date },
      reason: { type: String }
    }]
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'sold', 'inactive'],
    default: 'pending'
  },
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// Create index for location-based queries
scooterSchema.index({ location: '2dsphere' });

// Create index for text search
scooterSchema.index({
  title: 'text',
  brand: 'text',
  model: 'text',
  description: 'text'
});

module.exports = mongoose.model('Scooter', scooterSchema);