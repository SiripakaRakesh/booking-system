const express = require('express');
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const router = express.Router();

// Verify token middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Create booking
router.post('/', verifyToken, async (req, res) => {
  try {
    const { serviceId, date, timeSlot, notes } = req.body;
    const service = await Service.findById(serviceId);
    
    if (!service) return res.status(404).json({ message: 'Service not found' });
    
    const booking = new Booking({
      user: req.user.id,
      service: serviceId,
      date,
      timeSlot,
      notes,
      totalPrice: service.price,
      status: 'pending'
    });
    
    const newBooking = await booking.save();
    await newBooking.populate(['user', 'service']);
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get user bookings
router.get('/user/my-bookings', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate(['service', 'user']);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all bookings (admin)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().populate(['user', 'service']);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update booking status
router.put('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate(['user', 'service']);
    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
