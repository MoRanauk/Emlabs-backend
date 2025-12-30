const mongoose = require('mongoose');
const fs = require('fs'); // Added to read your JSON file

// 1. DATABASE CONNECTION
const MONGO_URI = "mongodb+srv://moranauk_db_user:Emlabswuaze@cluster0.ajhuw6r.mongodb.net/Emlabs=Cluster0";

// 2. SCHEMA DEFINITION (Matches your Clothing.json structure)
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    currency: String,
    image: String, // Changed from images: [String] to image: String to match your JSON
    description: String,
    category: String,
    subCategory: String // Added to support your filtering logic
});

const Product = mongoose.model('Product', productSchema);

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to MongoDB Atlas...");

        // 3. READ THE CLOTHING.JSON FILE
        // Make sure the filename matches exactly (case-sensitive)
        const data = JSON.parse(fs.readFileSync('./Clothing.json', 'utf-8'));
        
        // 4. CLEAN AND PUSH
        console.log("Wiping old catalog...");
        await Product.deleteMany({}); 
        
        console.log(`Uploading ${data.length} items from Clothing.json...`);
        await Product.insertMany(data);
        
        console.log("SUCCESS: New catalog is now LIVE in MongoDB!");
        process.exit();
    } catch (error) {
        console.error("Database seeding failed:", error);
        process.exit(1);
    }
}

seed();