const express = require('express');
const router = express.Router();
const {
    getHotels,
    getHotelById,
    getHotelRooms,
    getHotelReviews,
    searchHotels
} = require('../controllers/hotelController');

router.get('/', getHotels);
router.get('/search', searchHotels);
router.get('/:id', getHotelById);
router.get('/:id/rooms', getHotelRooms);
router.get('/:id/reviews', getHotelReviews);

module.exports = router;
