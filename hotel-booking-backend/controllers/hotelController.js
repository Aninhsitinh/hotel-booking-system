const Hotel = require('../models/Hotel');
const Room = require('../models/Room');
const Review = require('../models/Review');

// @desc    Get all hotels
// @route   GET /api/hotels
// @access  Public
const getHotels = async (req, res) => {
    try {
        const { city, minPrice, maxPrice, amenities, rating } = req.query;

        let query = {};

        if (city) {
            query['location.city'] = { $regex: city, $options: 'i' };
        }

        if (minPrice || maxPrice) {
            query['price.min'] = {};
            if (minPrice) query['price.min'].$gte = Number(minPrice);
            if (maxPrice) query['price.max'] = { $lte: Number(maxPrice) };
        }

        if (amenities) {
            const amenitiesArray = amenities.split(',');
            query.amenities = { $all: amenitiesArray };
        }

        if (rating) {
            query.rating = { $gte: Number(rating) };
        }

        const hotels = await Hotel.find(query);
        res.json(hotels);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get hotel by ID
// @route   GET /api/hotels/:id
// @access  Public
const getHotelById = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);

        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }

        res.json(hotel);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get hotel rooms
// @route   GET /api/hotels/:id/rooms
// @access  Public
const getHotelRooms = async (req, res) => {
    try {
        const rooms = await Room.find({ hotelId: req.params.id, status: 'available' });
        res.json(rooms);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get hotel reviews
// @route   GET /api/hotels/:id/reviews
// @access  Public
const getHotelReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ hotelId: req.params.id })
            .populate('userId', 'firstName lastName')
            .sort('-createdAt');
        res.json(reviews);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Search hotels
// @route   GET /api/hotels/search
// @access  Public
const searchHotels = async (req, res) => {
    try {
        const { destination, checkIn, checkOut, guests } = req.query;

        let query = {};

        if (destination) {
            query.$or = [
                { 'location.city': { $regex: destination, $options: 'i' } },
                { name: { $regex: destination, $options: 'i' } }
            ];
        }

        const hotels = await Hotel.find(query);
        res.json(hotels);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getHotels,
    getHotelById,
    getHotelRooms,
    getHotelReviews,
    searchHotels
};
