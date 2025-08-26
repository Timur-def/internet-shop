// server/server.js
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectDB = require("./db");
const usersRoute = require("./routes/users");
const authRoute = require("./routes/auth");
const productsRoute = require("./routes/products");
const path = require("path");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Разрешите доступ с React-приложения (Vite)
  credentials: true // Разрешите отправку cookie
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware configuration
app.use(session({
  secret: 'YOUR_SESSION_SECRET',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // В production замените на true
    httpOnly: true
  }
}));

// Serve static files from the uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoute);
app.use("/api/users", usersRoute);
app.use("/api/products", productsRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
