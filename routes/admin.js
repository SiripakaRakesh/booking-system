const express = require('express');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const router = express.Router();

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
    const totalRevenue = await Booking.aggregate([
      { $match: { paymentStatus: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalServices = await Service.countDocuments();
    
    res.json({
      totalBookings,
      confirmedBookings,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalServices
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get recent bookings
router.get('/bookings/recent', async (req, res) => {
  try {
    const bookings = await Booking.find().populate(['user', 'service']).sort({ createdAt: -1 }).limit(10);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
