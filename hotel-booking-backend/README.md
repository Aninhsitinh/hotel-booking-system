# Hotel Booking API

Backend API for hotel booking application built with Node.js, Express, and MongoDB.

## Features

- User authentication (JWT)
- Hotel search and filtering
- Room management
- Booking system
- Admin dashboard
- Vietnamese hotels dataset

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hotel-booking
JWT_SECRET=your-secret-key
NODE_ENV=development
```

3. Install MongoDB locally or use MongoDB Atlas

4. Seed the database with Vietnamese hotels:
```bash
npm run seed
```

5. Start development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update-profile` - Update profile

### Hotels
- `GET /api/hotels` - Get all hotels (with filters)
- `GET /api/hotels/search` - Search hotels
- `GET /api/hotels/:id` - Get hotel details
- `GET /api/hotels/:id/rooms` - Get hotel rooms
- `GET /api/hotels/:id/reviews` - Get reviews

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Admin (requires admin role)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/bookings` - All bookings
- `PUT /api/admin/bookings/:id` - Update booking
- `GET /api/admin/rooms` - All rooms
- `PUT /api/admin/rooms/:id` - Update room
- `POST /api/admin/hotels` - Create hotel
- `PUT /api/admin/hotels/:id` - Update hotel

## Admin Credentials

After seeding:
- **Email**: admin@hotel.com
- **Password**: admin123

## Vietnamese Hotels

The database includes 7 hotels across Vietnam:
- Khách Sạn Metropole (Hà Nội)
- Vinpearl Resort & Spa (Phú Quốc)
- Anantara Hoi An Resort (Hội An)
- InterContinental (Đà Nẵng)
- Mường Thanh Luxury (Nha Trang)
- Sapa Jade Hill Resort (Sa Pa)
- Azerai La Residence (Huế)

Each hotel has 3 room types with Vietnamese location data.
