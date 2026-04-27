const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// 🔹 MongoDB Connection with Error Handling
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed");
    console.error("Reason:", error.message);
  });

// 🔹 Optional: listen for runtime DB errors
mongoose.connection.on('error', err => {
  console.error("❌ MongoDB runtime error:", err.message);
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/waste', require('./routes/waste'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/routes', require('./routes/routeOptimization'));

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
