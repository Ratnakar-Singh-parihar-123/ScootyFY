const Scooter = require('../models/Scooter');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// @desc    Get all scooters with filtering
// @route   GET /api/scooters
// @access  Public
const getScooters = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      brand,
      model,
      city,
      priceMin,
      priceMax,
      condition,
      fuelType,
      forRent,
      forSale,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      lat,
      lng,
      radius = 10
    } = req.query;

    // Build query object
    let query = { status: 'approved' };

    // Filter by brand
    if (brand) {
      query.brand = new RegExp(brand, 'i');
    }

    // Filter by model
    if (model) {
      query.model = new RegExp(model, 'i');
    }

    // Filter by city
    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }

    // Filter by price range
    if (priceMin || priceMax) {
      query.price = {};
      if (priceMin) query.price.$gte = parseFloat(priceMin);
      if (priceMax) query.price.$lte = parseFloat(priceMax);
    }

    // Filter by condition
    if (condition) {
      query.condition = condition;
    }

    // Filter by fuel type
    if (fuelType) {
      query.fuelType = fuelType;
    }

    // Filter by availability
    if (forRent === 'true') {
      query['availability.forRent'] = true;
    }
    if (forSale === 'true') {
      query['availability.forSale'] = true;
    }

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Location-based search
    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseFloat(radius) * 1000 // Convert km to meters
        }
      };
    }

    // Build sort object
    let sortObj = {};
    if (sortBy === 'price') {
      sortObj.price = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'rating') {
      sortObj['ratings.average'] = -1;
    } else if (sortBy === 'year') {
      sortObj.year = sortOrder === 'asc' ? 1 : -1;
    } else {
      sortObj.createdAt = -1;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const scooters = await Scooter.find(query)
      .populate('owner', 'name email phone avatar')
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Scooter.countDocuments(query);

    res.status(200).json({
      success: true,
      data: scooters,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        hasNext: skip + scooters.length < total,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Get scooters error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching scooters'
    });
  }
};

// @desc    Get single scooter by ID
// @route   GET /api/scooters/:id
// @access  Public
const getScooterById = async (req, res) => {
  try {
    const scooter = await Scooter.findById(req.params.id)
      .populate('owner', 'name email phone avatar location')
      .populate('reviews.user', 'name avatar');

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found'
      });
    }

    res.status(200).json({
      success: true,
      data: scooter
    });

  } catch (error) {
    console.error('Get scooter by ID error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid scooter ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching scooter'
    });
  }
};

// @desc    Create new scooter listing
// @route   POST /api/scooters
// @access  Private
const createScooter = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const scooterData = {
      ...req.body,
      owner: req.user.id
    };

    const scooter = await Scooter.create(scooterData);

    const populatedScooter = await Scooter.findById(scooter._id)
      .populate('owner', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Scooter listing created successfully',
      data: populatedScooter
    });

  } catch (error) {
    console.error('Create scooter error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating scooter listing'
    });
  }
};

// @desc    Update scooter listing
// @route   PUT /api/scooters/:id
// @access  Private (Owner only)
const updateScooter = async (req, res) => {
  try {
    const scooter = await Scooter.findById(req.params.id);

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found'
      });
    }

    // Check if user is owner or admin
    if (scooter.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this scooter'
      });
    }

    const updatedScooter = await Scooter.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('owner', 'name email phone');

    res.status(200).json({
      success: true,
      message: 'Scooter updated successfully',
      data: updatedScooter
    });

  } catch (error) {
    console.error('Update scooter error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid scooter ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating scooter'
    });
  }
};

// @desc    Delete scooter listing
// @route   DELETE /api/scooters/:id
// @access  Private (Owner only)
const deleteScooter = async (req, res) => {
  try {
    const scooter = await Scooter.findById(req.params.id);

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found'
      });
    }

    // Check if user is owner or admin
    if (scooter.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this scooter'
      });
    }

    await Scooter.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Scooter listing deleted successfully'
    });

  } catch (error) {
    console.error('Delete scooter error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid scooter ID format'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while deleting scooter'
    });
  }
};

// @desc    Get scooters by location (for map view)
// @route   GET /api/scooters/location/:lat/:lng/:radius
// @access  Public
const getScootersByLocation = async (req, res) => {
  try {
    const { lat, lng, radius = 10 } = req.params;

    const scooters = await Scooter.find({
      status: 'approved',
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseFloat(radius) * 1000 // Convert km to meters
        }
      }
    })
    .populate('owner', 'name avatar')
    .select('title brand model price location images availability ratings');

    res.status(200).json({
      success: true,
      data: scooters
    });

  } catch (error) {
    console.error('Get scooters by location error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching scooters by location'
    });
  }
};

// @desc    Add review to scooter
// @route   POST /api/scooters/:id/reviews
// @access  Private
const addScooterReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    const scooter = await Scooter.findById(req.params.id);

    if (!scooter) {
      return res.status(404).json({
        success: false,
        message: 'Scooter not found'
      });
    }

    // Check if user has already reviewed this scooter
    const existingReview = scooter.reviews.find(
      review => review.user.toString() === req.user.id
    );

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this scooter'
      });
    }

    // Add review
    scooter.reviews.push({
      user: req.user.id,
      rating: parseInt(rating),
      comment: comment || ''
    });

    // Update average rating
    const totalRating = scooter.reviews.reduce((acc, review) => acc + review.rating, 0);
    scooter.ratings.average = totalRating / scooter.reviews.length;
    scooter.ratings.count = scooter.reviews.length;

    await scooter.save();

    const updatedScooter = await Scooter.findById(req.params.id)
      .populate('reviews.user', 'name avatar')
      .populate('owner', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      data: updatedScooter
    });

  } catch (error) {
    console.error('Add scooter review error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding review'
    });
  }
};

module.exports = {
  getScooters,
  getScooterById,
  createScooter,
  updateScooter,
  deleteScooter,
  getScootersByLocation,
  addScooterReview
};
