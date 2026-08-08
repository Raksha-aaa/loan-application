const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Application = require("./models/Application");
const bcrypt = require("bcrypt");

const app = express();

// ===============================
// Middleware
// ===============================

app.use(cors());
app.use(express.json());

// ===============================
// MongoDB Connection
// ===============================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");
    console.log("Database:", mongoose.connection.name);
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// ===============================
// Test Route
// ===============================

app.get("/", (req, res) => {
  res.send("Backend Server is Running 🚀");
});

// ===============================
// Register User
// ===============================

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration successful",
    });
  } catch (error) {
    console.error("Registration Error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ===============================
// Login User
// ===============================

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ===============================
// Submit Loan Application
// ===============================

app.post("/applications", async (req, res) => {
  try {
    const applicationData = req.body;

    const newApplication = new Application(applicationData);

    await newApplication.save();

    res.status(201).json({
      message: "Loan application submitted successfully",
      application: newApplication,
    });
  } catch (error) {
    console.error("Application Error:", error);

    res.status(500).json({
      message: "Failed to submit loan application",
    });
  }
});

// ===============================
// Get User Applications
// ===============================

app.get("/applications/:userId", async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.params.userId,
    });

    res.status(200).json(applications);
  } catch (error) {
    console.error("Fetch Applications Error:", error);

    res.status(500).json({
      message: "Failed to fetch applications",
    });
  }
});

// ===============================
// Get All Applications - Admin
// ===============================

app.get("/admin/applications", async (req, res) => {
  try {
    const applications = await Application.find();

    res.status(200).json(applications);
  } catch (error) {
    console.error("Admin Applications Error:", error);

    res.status(500).json({
      message: "Failed to fetch applications",
    });
  }
});

// ===============================
// Update Application Status - Admin
// ===============================

app.put("/admin/applications/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const updatedApplication =
      await Application.findByIdAndUpdate(
        req.params.id,
        { status },
        { returnDocument: "after" }
      );

    if (!updatedApplication) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application status updated successfully",
      application: updatedApplication,
    });
  } catch (error) {
    console.error("Update Status Error:", error);

    res.status(500).json({
      message: "Failed to update application status",
    });
  }
});

// ===============================
// Create Admin User
// ===============================

app.post("/create-admin", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email and password",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      existingUser.isAdmin = true;

      await existingUser.save();

      return res.status(200).json({
        message: "Existing user is now an admin",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new User({
      name,
      email,
      password: hashedPassword,
      isAdmin: true,
    });

    await admin.save();

    res.status(201).json({
      message: "Admin created successfully",
    });
  } catch (error) {
    console.error("Create Admin Error:", error);

    res.status(500).json({
      message: "Failed to create admin",
    });
  }
});

// ===============================
// Start Server
// ===============================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});