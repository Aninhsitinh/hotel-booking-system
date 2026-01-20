const express = require('express');
const router = express.Router();
const {
    getDashboardStats,
    getAllBookings,
    updateBookingStatus,
    getAllRooms,
    updateRoom,
    createHotel,
    updateHotel
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

// All routes require admin access
router.use(protect, admin);

router.get('/stats', getDashboardStats);
router.get('/bookings', getAllBookings);
router.put('/bookings/:id', updateBookingStatus);
router.get('/rooms', getAllRooms);
router.put('/rooms/:id', updateRoom);
router.post('/hotels', createHotel);
router.put('/hotels/:id', updateHotel);

module.exports = router;
