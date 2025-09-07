const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Import controller (to be implemented)
// const adminController = require('../controllers/adminController');

// Admin dashboard stats
router.get('/stats', auth, (req, res) => {
  res.status(501).json({ message: 'Admin dashboard stats endpoint - Not implemented yet' });
});

// Get all users (admin only)
router.get('/users', auth, (req, res) => {
  res.status(501).json({ message: 'Get all users endpoint - Not implemented yet' });
});

// Update user status (block/unblock) (admin only)
router.put('/users/:id/status', auth, (req, res) => {
  res.status(501).json({ message: 'Update user status endpoint - Not implemented yet' });
});

// Get all scooter listings (admin only)
router.get('/scooters', auth, (req, res) => {
  res.status(501).json({ message: 'Get all scooter listings endpoint - Not implemented yet' });
});

// Approve/reject scooter listing (admin only)
router.put('/scooters/:id/status', auth, (req, res) => {
  res.status(501).json({ message: 'Update scooter listing status endpoint - Not implemented yet' });
});

// Get all bookings (rentals and services) (admin only)
router.get('/bookings', auth, (req, res) => {
  res.status(501).json({ message: 'Get all bookings endpoint - Not implemented yet' });
});

// Get all payments (admin only)
router.get('/payments', auth, (req, res) => {
  res.status(501).json({ message: 'Get all payments endpoint - Not implemented yet' });
});

module.exports = router;