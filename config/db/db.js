const mongoose = require('mongoose');

const db = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/adminPanel-Category');
        console.log("db Connected...");
    } catch (err) {
        console.log("db Connection Error:", err);
    }
};

module.exports = db;
