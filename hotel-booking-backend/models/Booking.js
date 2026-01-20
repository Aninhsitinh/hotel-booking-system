const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    hotelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true
    },
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room',
        required: true
    },
    checkIn: {
        type: Date,
        required: [true, 'Please provide check-in date']
    },
    checkOut: {
        type: Date,
        required: [true, 'Please provide check-out date']
    },
    guests: {
        type: Number,
        required: true,
        default: 1
    },
    guestInfo: {
        firstName: String,
        lastName: String,
        email: String,
        phone: String,
        specialRequests: String
    },
    totalPrice: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'confirmed'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'completed'
    },
    paymentMethod: {
        type: String,
        enum: ['card', 'paypal', 'property'],
        default: 'card'
    },
    confirmationCode: {
        type: String,
        unique: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Generate confirmation code before saving
bookingSchema.pre('save', function (next) {
    if (!this.confirmationCode) {
        this.confirmationCode = 'BK' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase();
    }
    next();
});

module.exports = mongoose.model('Booking', bookingSchema);
