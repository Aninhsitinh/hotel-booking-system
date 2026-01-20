const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide hotel name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide description']
    },
    location: {
        city: {
            type: String,
            required: true
        },
        district: String,
        address: String,
        coordinates: {
            lat: Number,
            lng: Number
        }
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    amenities: [String],
    images: [String],
    price: {
        min: Number,
        max: Number
    },
    featured: {
        type: Boolean,
        default: false
    },
    checkIn: {
        type: String,
        default: 'After 3:00 PM'
    },
    checkOut: {
        type: String,
        default: 'Before 12:00 PM'
    },
    nearbyPlaces: [String],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Hotel', hotelSchema);
