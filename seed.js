const mongoose = require('mongoose');
const { Category, User, Product } = require('./models');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI).then(async () => {
    await Category.deleteMany({}); await User.deleteMany({}); await Product.deleteMany({});
    const myProducts = [{ id: "EM-001", description: "EmLabs Classic Logo Tee", preview: { url: "https://via.placeholder.com/600" }, price: { amount: 25.0, currency: "USD", discount: { amount: 18.75, percent: 25 } }, work: { id: "1001", title: "Retro Arcade Cabinet", artistShopDisplayName: "EmLabs Official" }, productPageUrl: "/i/t-shirt/1001" }, { id: "EM-002", description: "EmLabs Sticker", preview: { url: "https://via.placeholder.com/600" }, price: { amount: 5.0, currency: "USD", discount: { amount: 3.75, percent: 25 } }, work: { id: "1002", title: "EmLabs Logo", artistShopDisplayName: "EmLabs Official" }, productPageUrl: "/i/sticker/1002" }];
    await Product.insertMany(myProducts);
    console.log('Database Seeded!'); process.exit();
}).catch(err => { console.error(err); process.exit(1); });
