const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'INR'
  },
  paymentType: {
    type: String,
    enum: ['rental', 'purchase', 'service', 'deposit', 'refund'],
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['credit_card', 'debit_card', 'upi', 'net_banking', 'wallet', 'cash'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded', 'partially_refunded'],
    default: 'pending'
  },
  transactionId: {
    type: String
  },
  orderId: {
    type: String
  },
  paymentGateway: {
    type: String,
    enum: ['razorpay', 'stripe', 'cash', 'other'],
    required: true
  },
  paymentGatewayResponse: {
    type: Object
  },
  relatedTo: {
    model: {
      type: String,
      enum: ['Rental', 'Scooter', 'Service'],
      required: true
    },
    id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'relatedTo.model'
    }
  },
  description: {
    type: String,
    trim: true
  },
  receiptUrl: {
    type: String
  },
  refundReason: {
    type: String
  },
  refundAmount: {
    type: Number,
    min: 0
  },
  refundDate: {
    type: Date
  },
  refundTransactionId: {
    type: String
  },
  metadata: {
    type: Object
  }
}, { timestamps: true });

// Create index for user-based queries
paymentSchema.index({ user: 1 });

// Create index for related entity queries
paymentSchema.index({ 'relatedTo.model': 1, 'relatedTo.id': 1 });

module.exports = mongoose.model('Payment', paymentSchema);