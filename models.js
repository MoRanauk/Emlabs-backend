const mongoose = require('mongoose');

// 1. Navigation & Category Schema
const CategorySchema = new mongoose.Schema({
    name: String,
    slug: String,
    isNewItem: { type: Boolean, default: false },
    parentCategory: { type: String, default: null } 
});

// 2. Artist/User Schema
const UserSchema = new mongoose.Schema({
    name: String,
    username: { type: String, unique: true },
    avatar: String,
    isArtist: { type: Boolean, default: false },
    bio: String
});

// 3. Product Schema
const ProductSchema = new mongoose.Schema({
    title: String,
    imageUrl: String,
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    basePrice: Number,
    discountPrice: Number,
    category: String,
    tags: [String],
    isFeatured: { type: Boolean, default: false }
});

module.exports = {
    Category: mongoose.model('Category', CategorySchema),
    User: mongoose.model('User', UserSchema),
    Product: mongoose.model('Product', ProductSchema)
};