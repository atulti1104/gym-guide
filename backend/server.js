const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyAdmin = require("./middleware/authMiddleware");

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.send("GYM GUIDE Backend is Running!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        message: "Backend API is Working Successfully!",
        status: "Success"
    });
});

// Admin Login API
app.post("/api/admin/login", (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    const sql = "SELECT * FROM admins WHERE username = ?";

    db.query(sql, [username], async (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const admin = results[0];

        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const token = jwt.sign(
            {
                id: admin.id,
                username: admin.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Admin login successful!",
            token: token
        });

    });

});

// User Registration API
app.post("/api/register", (req, res) => {

    const {
        full_name,
        email,
        phone,
        age,
        gender,
        height,
        weight,
        fitness_goal,
        experience
    } = req.body;

    const sql = `
        INSERT INTO users
        (full_name, email, phone, age, gender, height, weight, fitness_goal, experience)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        full_name,
        email,
        phone,
        age,
        gender,
        height,
        weight,
        fitness_goal,
        experience
    ];

    db.query(sql, values, (err, result) => {

       if (err) {
    console.log("REGISTRATION ERROR:", err);

    return res.status(500).json({
        message: err.message,
        code: err.code
    });
}

        res.status(201).json({
            message: "User registered successfully!",
            userId: result.insertId
        });

    });

});

// Get All Registered Users (Admin API)
app.get("/api/admin/users", verifyAdmin, (req, res) => {

    const sql = `
    SELECT 
        users.*,
        fitness_plans.duration,
        fitness_plans.start_date,
        fitness_plans.end_date
    FROM users
    LEFT JOIN fitness_plans
    ON users.id = fitness_plans.user_id
    ORDER BY users.created_at DESC
`;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Unable to fetch users"
            });
        }

        res.status(200).json({
            message: "Users fetched successfully",
            users: results
        });

    });

});

app.post("/api/fitness-plan", (req, res) => {
    const { user_id, duration } = req.body;

    if (!user_id || !["1 Month", "3 Months"].includes(duration)) {
        return res.status(400).json({
            message: "Invalid user or plan duration"
        });
    }

    const startDate = new Date();
    const endDate = new Date(startDate);

    if (duration === "1 Month") {
        endDate.setMonth(endDate.getMonth() + 1);
    } else {
        endDate.setMonth(endDate.getMonth() + 3);
    }

    const sql = `
        INSERT INTO fitness_plans
        (user_id, duration, start_date, end_date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            user_id,
            duration,
            startDate.toISOString().slice(0, 10),
            endDate.toISOString().slice(0, 10)
        ],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Fitness plan creation failed"
                });
            }

            res.status(201).json({
                message: "Fitness plan created successfully!",
                planId: result.insertId
            });
        }
    );
});


app.get("/api/workout/:goal/:experience", (req, res) => {

    const { goal, experience } = req.params;

    const sql = `
        SELECT * FROM workout_plans
        WHERE fitness_goal = ?
        AND experience = ?
        ORDER BY id ASC
    `;

    db.query(sql, [goal, experience], (err, results) => {

        if (err) {
            console.log("Workout Error:", err);

            return res.status(500).json({
                message: "Unable to fetch workout plans"
            });
        }

        res.status(200).json({
            message: "Workout plans fetched successfully",
            workouts: results
        });
    });
});

// Save Contact Message
app.post("/api/contact", (req, res) => {

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO contact_messages (name, email, message)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, email, message], (err, result) => {

        if (err) {
            console.log("Contact Error:", err);

            return res.status(500).json({
                message: "Unable to save message"
            });
        }

        res.status(201).json({
            message: "Your message has been received successfully!"
        });

    });

});
// Server Port
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});