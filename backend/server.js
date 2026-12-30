
const express = require("express");
const path = require("path");
require("dotenv").config();

const db = require("./db");
const authRoutes = require("./authRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Authentication routes
app.use("/api/auth", authRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Test backend
app.get("/api/health", (req, res) => {
    res.json({
        message: "EasyShop backend is running!"
    });
});

// Test MySQL connection
app.get("/api/db-test", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1");

        res.json({
            message: "MySQL connected successfully!",
            result: result
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Get all products
app.get("/api/products", async (req, res) => {
    try {
        const [products] = await db.query(
            "SELECT * FROM products"
        );

        res.json(products);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to fetch products"
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`EasyShop server running at http://localhost:${PORT}`);
});
