const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');

// Import controller
const {
  getScooters,
  getScooterById,
  createScooter,
  updateScooter,
  deleteScooter,
  getScootersByLocation,
  addScooterReview
} = require('../controllers/scooterController');

// Validation middleware for scooter creation
const scooterValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('brand').notEmpty().withMessage('Brand is required'),
  body('model').notEmpty().withMessage('Model is required'),
  body('year').isInt({ min: 1990, max: new Date().getFullYear() }).withMessage('Valid year is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
  body('location.coordinates').isArray({ min: 2, max: 2 }).withMessage('Valid coordinates are required'),
  body('location.address').notEmpty().withMessage('Address is required'),
  body('location.city').notEmpty().withMessage('City is required'),
  body('condition').isIn(['New', 'Like New', 'Good', 'Fair', 'Poor']).withMessage('Valid condition is required')
];

// Get scooters by location (for map view) - Must be before /:id route
router.get('/location/:lat/:lng/:radius', getScootersByLocation);

// Get all scooters with optional filtering
router.get('/', getScooters);

// Get single scooter by ID
router.get('/:id', getScooterById);

// Create new scooter listing (requires authentication)
router.post('/', auth, scooterValidation, createScooter);

// Update scooter listing (requires authentication and ownership)
router.put('/:id', auth, updateScooter);

// Delete scooter listing (requires authentication and ownership)
router.delete('/:id', auth, deleteScooter);

// Add review to scooter
router.post('/:id/reviews', auth, addScooterReview);

// Upload scooter images (requires authentication and ownership)
router.post('/:id/images', auth, (req, res) => {
  res.status(501).json({ message: 'Upload scooter images endpoint - Not implemented yet' });
});

module.exports = router;