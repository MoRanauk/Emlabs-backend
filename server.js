const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { Product } = require('./models');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI);
app.get('/', (req, res) => res.send('EmLabs Backend is LIVE'));
app.get('/api/v1/products', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Running'));
