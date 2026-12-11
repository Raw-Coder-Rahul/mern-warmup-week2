const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const username = encodeURIComponent(process.env.DB_USERNAME);
        const password = encodeURIComponent(process.env.DB_PASSWORD);
        const cluster = process.env.DB_CLUSTER;

        const MONGO_URI = `mongodb+srv://${username}:${password}@${cluster}/`;

        const conn = await mongoose.connect(MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;