const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const Room = require('../models/Room');
const User = require('../models/User');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    try {
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const totalBookings = await Booking.countDocuments();
        const monthlyBookings = await Booking.countDocuments({
            createdAt: { $gte: firstDayOfMonth }
        });

        const monthlyRevenue = await Booking.aggregate([
            {
                $match: {
                    createdAt: { $gte: firstDayOfMonth },
                    paymentStatus: 'completed'
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$totalPrice' }
                }
            }
        ]);

        const activeGuests = await Booking.countDocuments({
            checkIn: { $lte: now },
            checkOut: { $gte: now },
            status: 'confirmed'
        });

        const totalRooms = await Room.countDocuments();
        const occupiedRooms = await Room.countDocuments({ status: 'occupied' });
        const occupancyRate = totalRooms > 0 ? ((occupiedRooms / totalRooms) * 100).toFixed(1) : 0;

        res.json({
            totalBookings,
            monthlyBookings,
            monthlyRevenue: monthlyRevenue[0]?.total || 0,
            activeGuests,
            occupancyRate
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAllBookings = async (req, res) => {
    try {
        const { limit = 50, status } = req.query;

        let query = {};
        if (status) {
            query.status = status;
        }

        const bookings = await Booking.find(query)
            .populate('hotelId roomId userId')
            .sort('-createdAt')
            .limit(parseInt(limit));

        res.json(bookings);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/admin/bookings/:id
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
    try {
        const { status, paymentStatus } = req.body;

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (status) booking.status = status;
        if (paymentStatus) booking.paymentStatus = paymentStatus;

        await booking.save();

        res.json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all rooms (Admin)
// @route   GET /api/admin/rooms
// @access  Private/Admin
const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find().populate('hotelId', 'name');
        res.json(rooms);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update room
// @route   PUT /api/admin/rooms/:id
// @access  Private/Admin
const updateRoom = async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json(room);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Create hotel
// @route   POST /api/admin/hotels
// @access  Private/Admin
const createHotel = async (req, res) => {
    try {
        const hotel = await Hotel.create(req.body);
        res.status(201).json(hotel);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update hotel
// @route   PUT /api/admin/hotels/:id
// @access  Private/Admin
const updateHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }

        res.json(hotel);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getDashboardStats,
    getAllBookings,
    updateBookingStatus,
    getAllRooms,
    updateRoom,
    createHotel,
    updateHotel
};
