const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  type: {
    type: String,
    enum: [
      'rental_request', 'rental_confirmed', 'rental_cancelled', 'rental_completed',
      'service_scheduled', 'service_status_update', 'service_completed',
      'payment_received', 'payment_refunded', 'payment_failed',
      'message_received', 'review_received', 'system_notification'
    ],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  read: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  },
  relatedTo: {
    model: {
      type: String,
      enum: ['Rental', 'Scooter', 'Service', 'Payment', 'User'],
      required: true
    },
    id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'relatedTo.model'
    }
  },
  actionUrl: {
    type: String
  },
  icon: {
    type: String
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  expiresAt: {
    type: Date
  }
}, { timestamps: true });

// Create index for recipient-based queries
notificationSchema.index({ recipient: 1, read: 1, createdAt: -1 });

// Create index for related entity queries
notificationSchema.index({ 'relatedTo.model': 1, 'relatedTo.id': 1 });

module.exports = mongoose.model('Notification', notificationSchema);