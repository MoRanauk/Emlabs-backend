const mongoose = require('mongoose');
const { Category, User, Product } = require('./models');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
    console.log('Connecting to database for seeding...');

    // 1. Clear existing data to avoid duplicates
    await Category.deleteMany({});
    await User.deleteMany({});
    await Product.deleteMany({});

    // 2. Create Categories
    await Category.create([
        { name: 'Clothing', slug: 'clothing', isNewItem: true },
        { name: 'Stickers', slug: 'stickers', isNewItem: false },
        { name: 'Phone Cases', slug: 'cases', isNewItem: false }
    ]);

    // 3. Create a Sample Artist
    const artist = await User.create({
        name: 'Jane Doe',
        username: 'janedoeart',
        isArtist: true,
        bio: 'Digital artist loving retro styles.'
    });

    // 4. Create a Sample Product linked to that Artist
    await Product.create({
        title: 'Retro Arcade Cabinet',
        imageUrl: 'https://via.placeholder.com/150',
        artist: artist._id,
        basePrice: 20.00,
        discountPrice: 15.00,
        category: 'Stickers',
        tags: ['Retro arcade', 'Gaming', '80s']
    });

    console.log('--- Data Successfully Seeded! ---');
    process.exit();
}).catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
});