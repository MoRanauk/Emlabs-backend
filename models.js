const mongoose = require('mongoose'); 
const productSchema = new mongoose.Schema({ id: String, description: String, preview: { url: String }, price: { amount: Number, currency: String, discount: { amount: Number, percent: Number } }, work: { id: String, title: String, artistShopDisplayName: String }, productPageUrl: String }); 
const categorySchema = new mongoose.Schema({ name: String, slug: String, isNewItem: Boolean }); 
const Product = mongoose.model('Product', productSchema); 
const Category = mongoose.model('Category', categorySchema); 
const User = mongoose.model('User', new mongoose.Schema({ name: String, username: String, isArtist: Boolean })); 
module.exports = { Product, Category, User }; 
