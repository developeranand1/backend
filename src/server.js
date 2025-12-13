//   const express = require('express');
//   const mongoose = require('mongoose');
//   const cors = require('cors');
//   const { PORT, MONGO_URI, CLIENT_ORIGIN } = require('./config');

//   const authRoutes = require('./routes/authRoutes');
//   const taskRoutes = require('./routes/taskRoutes');

//   const app = express();

//   // middlewares
//   app.use(express.json());
//   app.use(
//     cors({
//       origin: true,
//       credentials: true,
//     })
//   );

//   // test route
//   app.get('/', (req, res) => {
//     res.json({ message: 'API is running' });
//   });

//   // routes
//   app.use('/api/auth', authRoutes);
//   app.use('/api/tasks', taskRoutes);

//   // global error handler (very basic)
//   app.use((err, req, res, next) => {
//     console.error(err.stack);
//     res
//       .status(err.statusCode || 500)
//       .json({ message: err.message || 'Internal Server Error' });
//   });

//   // connect db + start server
//   mongoose
//     .connect(MONGO_URI)
//     .then(() => {
//       console.log('MongoDB connected');
//       // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//       if (process.env.VERCEL !== "1") {
//   app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

//   }
//     })
//     .catch((err) => {
//       console.error('MongoDB connection error:', err);
//     });
// module.exports = app;


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { PORT, MONGO_URI } = require("./config");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

/* -------------------- CORS -------------------- */
app.use(
  cors({
    origin: true,        // allow all origins
    credentials: true,
  })
);

/* -------------------- BODY PARSER -------------------- */
app.use(express.json());

/* -------------------- TEST ROUTE -------------------- */
app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

/* -------------------- ROUTES -------------------- */
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

/* -------------------- ERROR HANDLER -------------------- */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});

/* -------------------- MONGODB CONNECTION -------------------- */
let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect("mongodb+srv://skinternationallaw:AXCFFXuph6rSisNP@cluster0.9oxkzrs.mongodb.net/");
    isConnected = true;
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}
connectDB();

/* -------------------- START SERVER (LOCAL ONLY) -------------------- */
if (process.env.VERCEL !== "1") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
