const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Import controller (to be implemented)
// const serviceController = require('../controllers/serviceController');

// Get all service bookings (admin only)
router.get('/admin', auth, (req, res) => {
  res.status(501).json({ message: 'Get all service bookings endpoint (admin) - Not implemented yet' });
});

// Get user's service bookings
router.get('/user', auth, (req, res) => {
  res.status(501).json({ message: 'Get user service bookings endpoint - Not implemented yet' });
});

// Get service booking by ID
router.get('/:id', auth, (req, res) => {
  res.status(501).json({ message: 'Get service booking by ID endpoint - Not implemented yet' });
});

// Create new service booking
router.post('/', auth, (req, res) => {
  res.status(501).json({ message: 'Create service booking endpoint - Not implemented yet' });
});

// Update service booking status (admin only)
router.put('/:id/status', auth, (req, res) => {
  res.status(501).json({ message: 'Update service booking status endpoint - Not implemented yet' });
});

// Cancel service booking
router.put('/:id/cancel', auth, (req, res) => {
  res.status(501).json({ message: 'Cancel service booking endpoint - Not implemented yet' });
});

// Get service types and pricing
router.get('/types', (req, res) => {
  res.status(501).json({ message: 'Get service types endpoint - Not implemented yet' });
});

module.exports = router;