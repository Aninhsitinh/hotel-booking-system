const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Hotel = require('../models/Hotel');
const Room = require('../models/Room');
const User = require('../models/User');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

const vietnameseHotels = [
    {
        name: 'Khách Sạn Metropole',
        description: 'Khách sạn lịch sử sang trọng tại trung tâm Hà Nội với kiến trúc Pháp cổ điển và dịch vụ đẳng cấp thế giới.',
        location: {
            city: 'Hà Nội',
            district: 'Hoàn Kiếm',
            address: '15 Phố Ngô Quyền, Hoàn Kiếm, Hà Nội',
            coordinates: { lat: 21.0245, lng: 105.8412 }
        },
        rating: 4.9,
        reviewCount: 1240,
        amenities: ['Free Wifi', 'Swimming Pool', 'Spa & Wellness', 'Restaurant', 'Fitness Center', 'Valet Parking'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCCfLzr7bUSZIs6veIneNJPOskIBOA0xPbvK8mhB8ka0J84-TWZcx-Ud7_Ihf6-urLmWPcUdtFCSfE6P9ssXkiwvbDaeBSuEAT5hWXGu7HznP6P8s4UVJK9EyZ3MUs2dMRTGtCkh5q1xk_ZHNb6nxIQoGco1DKvQ2NG_xwAJ7LLV57K8rjAAJ73SmbwZ2KELkdL6pgOKzruviRlb-yqLeIm5o7ivyva4RnATMqSe518YYuNkH8qIl4PiKex7rnraECu-xdudHL8PoRU'
        ],
        price: { min: 250, max: 800 },
        featured: true,
        nearbyPlaces: ['5 phút đi bộ đến Hồ Hoàn Kiếm', '10 phút đi bộ đến Phố Cổ', '200m đến nhà hát Lớn']
    },
    {
        name: 'Vinpearl Resort & Spa Phú Quốc',
        description: 'Khu nghỉ dưỡng 5 sao bên bờ biển với bãi cát trắng riêng tư, spa sang trọng và ẩm thực đa dạng.',
        location: {
            city: 'Phú Quốc',
            district: 'Bãi Dài',
            address: 'Bãi Dài, Gành Dầu, Phú Quốc, Kiên Giang',
            coordinates: { lat: 10.2875, lng: 103.9695 }
        },
        rating: 4.8,
        reviewCount: 2104,
        amenities: ['Free Wifi', 'Private Beach', 'Infinity Pool', 'Spa', 'Water Sports', 'Kids Club'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBLjB0xsIMnzojeYYIUMENr1TdQ-VQRICFhid-Ov4uUbH5RkfGcVQvYe9sv0ER6JE-kxbX0ySvooLuNZho81ufwCnDEfpN0RSWztEk2OojYO5PtTRtm6Jr4igkEZRqAazFFPKA8A-RITM-KBBxfrWc3w0mFnOeKLSBtkEdZ-RuvpChkxtvp_3CQ-EKvLvWED-WtxcK2H5I8vqsYRRnyof1KrNuX7fLVO0d2A9CUDKpVAShQC3F6NF5Id9b94X9AKOii7LFoHkUF777m'
        ],
        price: { min: 180, max: 500 },
        featured: true,
        nearbyPlaces: ['Bãi Sao 15km', 'Vinpearl Safari 5km', 'Chợ đêm Phú Quốc 20km']
    },
    {
        name: 'Anantara Hoi An Resort',
        description: 'Khu nghỉ dưỡng ven sông thanh bình kết hợp kiến trúc truyền thống Việt Nam và tiện nghi hiện đại.',
        location: {
            city: 'Hội An',
            district: 'Cẩm An',
            address: '1 Phố Bà Triệu, Cẩm An, Hội An, Quảng Nam',
            coordinates: { lat: 15.8767, lng: 108.3380 }
        },
        rating: 4.9,
        reviewCount: 842,
        amenities: ['Free Wifi', 'Pool', 'Spa', 'Restaurant', 'Bicycle Rental', 'Cooking Class'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDrj9crLus6ppExssfo_AmBWZxAXJdRWx3MCp-vFpyV3AQuB72BkwLe2DzadUxwyjRj2IfQUzUPBoeOOmXGR5Nn5UwWUIcZzegoE4pDYpkaKFc05R4ynG-Bl5258jZlLepRQMwZuHPca-QeidU6tUWB58Nu4lC0psh9NfrxCHnly0xSenpIchCZtxF_cYFysNnSAorNI4MaK-mJyUETzlxqS03C4S_V1BORHMtXlOj2s9vDiy6NkbqIIS35rteXIINGcXKlqVPBWyB4'
        ],
        price: { min: 200, max: 450 },
        featured: true,
        nearbyPlaces: ['Phố Cổ Hội An 3km', 'Bãi biển An Bàng 4km', 'Rừng Dừa Bảy Mẫu 2km']
    },
    {
        name: 'InterContinental Đà Nẵng',
        description: 'Khách sạn 5 sao sang trọng bên bờ biển Mỹ Khê với tầm nhìn tuyệt đẹp ra Biển Đông.',
        location: {
            city: 'Đà Nẵng',
            district: 'Sơn Trà',
            address: 'Bãi Bắc, Sơn Trà, Đà Nẵng',
            coordinates: { lat: 16.0544, lng: 108.2423 }
        },
        rating: 4.7,
        reviewCount: 1580,
        amenities: ['Free Wifi', 'Beach Access', 'Infinity Pool', 'Spa', 'Multiple Restaurants', 'Fitness Center'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCaPQz-cfixFJrEWAiMP49UOhG-8_PFQA_BiAheygJsHZUA4Qvvw8hjflonwijCaxDiKZKQvZIx7SOS8w3Jqcq_wggSLjIXw4xn3fvEl8mxGBBtH1lMu8cRLIyB_hVOoBNMVlFsxlKSZ67S5QjAavsJdgT1cF3eKElA_x3OY0R2MfOBLQHEoAPjzsByZqYZDDMv90McP7qL6d6o98k0R1_i4rVhJJdcnBfmrTXqmqAnIRQaZdZIKHPT1MZVkKuMaZTjF2xLIwkR-9Mk'
        ],
        price: { min: 220, max: 600 },
        featured: false,
        nearbyPlaces: ['Bãi biển Mỹ Khê 500m', 'Cầu Rồng 8km', 'Bán Đảo Sơn Trà 5km']
    },
    {
        name: 'Mường Thanh Luxury Nha Trang',
        description: 'Khách sạn cao cấp với view biển tuyệt đẹp và hồ bơi vô cực trên tầng thượng.',
        location: {
            city: 'Nha Trang',
            district: 'Trung Tâm',
            address: '60 Trần Phú, Lộc Thọ, Nha Trang, Khánh Hòa',
            coordinates: { lat: 12.2388, lng: 109.1967 }
        },
        rating: 4.6,
        reviewCount: 1204,
        amenities: ['Free Wifi', 'Rooftop Pool', 'Spa', 'Restaurant', 'Bar', 'Ocean View'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBG26iervX1-enX8F_6vSbc6k59Jwulw9d0-xOFXKHZ0cPmTm5n-SzGsluhzOWJt7iv_wM8MFvGKiP1RXxOW_DGQcKa8a1N0cExdC8e2ClEMFu_qysbyW9c6xF-pVMgGfHeDYOK9po_mcKHdHaHuF1r4VHhwUcvUGMc3CfwjoU69o8rjxkz2QFVIl15ru8x8EFWNUrGb91k_I_G3lJJsdmosRqGSSc_4barHEMWoZ9ksUjbXOxkUb9xje61v7zuSWTDDlkBRYMK-Lz7'
        ],
        price: { min: 150, max: 350 },
        featured: false,
        nearbyPlaces: ['Bãi biển Nha Trang 100m', 'Tháp Bà Ponagar 5km', 'Vinpearl Land 2km']
    },
    {
        name: 'Sapa Jade Hill Resort',
        description: 'Resort nghỉ dưỡng trên núi với view ruộng bậc thang tuyệt đẹp và không khí trong lành.',
        location: {
            city: 'Sa Pa',
            district: 'Trung Tâm',
            address: 'Mường Hoa, Sa Pa, Lào Cai',
            coordinates: { lat: 22.3364, lng: 103.8438 }
        },
        rating: 4.5,
        reviewCount: 680,
        amenities: ['Free Wifi', 'Mountain View', 'Restaurant', 'Fireplace', 'Trekking Tours', 'Hot Water'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD5_AFxAr1sgNltdaGmIkNy-fAu6uOvMgyJDR3rt6nTvR2aeKCt2fK0L66mB5Lq5rQ1nTNP3laMkqo2BSlnPoGHzwDP_vhUsq_m1A_sz_Bv5XiFRvoqJlw3Ta4O13nImvG02qVEQNXhb9EU2A-MDrcjekdehDpPgfWQFhy9HUSMyZthN-d4PVkyfER0d-ZS0-1sxeqftXHZzXy9VmM0yCkKmVZG-AEoqx21T5fQy7CBYcEFHAoVSZH_eJzLcwBikvLIg6Qb5taND2P3'
        ],
        price: { min: 100, max: 250 },
        featured: false,
        nearbyPlaces: ['Đỉnh Fansipan 15km', 'Chợ Sa Pa 2km', 'Thác Bạc 6km']
    },
    {
        name: 'Azerai La Residence Huế',
        description: 'Khách sạn boutique sang trọng bên sông Hương với phong cách Art Deco độc đáo.',
        location: {
            city: 'Huế',
            district: 'Trung Tâm',
            address: '5 Lê Lợi, Vĩnh Ninh, Huế, Thừa Thiên Huế',
            coordinates: { lat: 16.4637, lng: 107.5908 }
        },
        rating: 4.8,
        reviewCount: 520,
        amenities: ['Free Wifi', 'River View', 'Pool', 'Spa', 'Fine Dining', 'Cultural Tours'],
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBTgRnBgoP-T0Jsa_FYSXdTsADdSvZ8OdUXgikBAKz607GqOQUMaudqWE1BPwOEUt5uPtpLS-KrTBdxagiJZKWWLcCp06ufg2yeT6dL4296ag39jYlWAPoxkTFvHle9Hd0PDxRbQhlKETgDib7QUJzsnURsGjpK_8DFLwj3Ds3zBfOp9dhEGiIEC0aJN1DaJSvfikniMRjw0D4oKyXzZBrdsG1EQPEFYkRupRhzNWUwZAIBP_ekp2UzQ7Ykl964JLYBoGikQxBjK5yI'
        ],
        price: { min: 180, max: 400 },
        featured: false,
        nearbyPlaces: ['Đại Nội Huế 2km', 'Chùa Thiên Mụ 4km', 'Sông Hương 100m']
    }
];

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Hotel.deleteMany({});
        await Room.deleteMany({});
        await User.deleteMany({});

        console.log('Cleared existing data');

        // Create admin user
        const admin = await User.create({
            firstName: 'Admin',
            lastName: 'User',
            email: 'admin@hotel.com',
            password: 'admin123',
            role: 'admin',
            phone: '+84 (901) 234-5678'
        });

        console.log('Created admin user');

        // Create hotels
        const createdHotels = await Hotel.insertMany(vietnameseHotels);
        console.log(`Created ${createdHotels.length} hotels`);

        // Create rooms for each hotel
        for (const hotel of createdHotels) {
            const rooms = [
                {
                    hotelId: hotel._id,
                    type: 'Deluxe King Room',
                    bedType: '1 King Bed',
                    price: hotel.price.min + 50,
                    size: 35,
                    maxGuests: 2,
                    view: 'City View',
                    amenities: ['Coffee Maker', 'Bathtub', '55" TV', 'Minibar'],
                    images: [hotel.images[0]],
                    status: 'available',
                    featured: true,
                    cancellation: 'Free cancellation until 2 days before check-in'
                },
                {
                    hotelId: hotel._id,
                    type: 'Executive Suite',
                    bedType: '1 King Bed + Sofa',
                    price: hotel.price.min + 150,
                    size: 55,
                    maxGuests: 3,
                    view: 'Ocean View',
                    amenities: ['Living Area', 'Balcony', 'Kitchen', 'Coffee Maker'],
                    images: [hotel.images[0]],
                    status: 'available',
                    featured: false,
                    cancellation: 'Includes Breakfast'
                },
                {
                    hotelId: hotel._id,
                    type: 'Standard Twin Room',
                    bedType: '2 Twin Beds',
                    price: hotel.price.min,
                    size: 28,
                    maxGuests: 2,
                    view: 'Garden View',
                    amenities: ['Rain Shower', 'Work Desk', 'TV'],
                    images: [hotel.images[0]],
                    status: 'available',
                    featured: false,
                    cancellation: 'Non-refundable'
                }
            ];

            await Room.insertMany(rooms);
        }

        console.log('Created rooms for all hotels');
        console.log('\nDatabase seeded successfully!');
        console.log('\nAdmin credentials:');
        console.log('Email: admin@hotel.com');
        console.log('Password: admin123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
