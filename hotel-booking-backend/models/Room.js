const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    hotelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true
    },
    type: {
        type: String,
        required: [true, 'Please provide room type']
    },
    bedType: String,
    price: {
        type: Number,
        required: [true, 'Please provide room price']
    },
    size: Number, // in square meters
    maxGuests: {
        type: Number,
        default: 2
    },
    view: String,
    amenities: [String],
    images: [String],
    status: {
        type: String,
        enum: ['available', 'occupied', 'maintenance'],
        default: 'available'
    },
    featured: {
        type: Boolean,
        default: false
    },
    cancellation: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Room', roomSchema);
