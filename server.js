const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import the models you created in Step 3
const { Category, User, Product } = require('./models');

const app = express();

// Middleware
app.use(cors()); // Allows your frontend to talk to this backend
app.use(express.json()); // Allows the server to understand JSON data

// Connect to Database using the URI from your .env file
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('Connection error:', err));

/** ROUTES **/

// 1. Get Navigation Categories
app.get('/api/v1/navigation', async (req, res) => {
    try {
        const navItems = await Category.find({ parentCategory: null });
        res.json(navItems);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Search Products and Artists
app.get('/api/v1/search', async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);
        
        const results = await Product.find({
            $or: [
                { title: { $regex: q, $options: 'i' } },
                { tags: { $in: [new RegExp(q, 'i')] } }
            ]
        }).populate('artist');
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Get Featured Artists
app.get('/api/v1/artists/featured', async (req, res) => {
    try {
        const artists = await User.find({ isArtist: true }).limit(5);
        res.json(artists);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Get Products by Tag (e.g., Fan Art)
app.get('/api/v1/products/fan-art', async (req, res) => {
    try {
        const { show } = req.query; 
        const query = show ? { tags: show } : {};
        
        const products = await Product.find(query).populate('artist');
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`EmLabs Backend running on port ${PORT}`));