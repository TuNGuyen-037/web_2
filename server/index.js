const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // Thư viện để quản lý biến môi trường
const cors = require('cors')

const authRoutes = require('./routes/auth'); // Import routes
const postRoutes = require('./routes/post'); // Import post routes

const connectDB = async () => {
  try {
    await mongoose.connect(
    `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@mern-learnit.e3qcy4a.mongodb.net/?retryWrites=true&w=majority&appName=mern-learnit`
  );
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

connectDB(); // <- Đừng quên gọi hàm kết nối DB

const app = express();
app.use(express.json()); // Middleware để parse JSON request body4
app.use(cors())

// Gọi tới routes
app.use('/api/auth',authRoutes);
app.use('/api/posts', postRoutes);


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
