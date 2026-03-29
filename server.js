const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(express.static("public"));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/registerDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Model
const User = require("./models/user");

// Route
app.post("/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const user = new User({ name, email, phone, password });
    await user.save();

    res.json({ message: "User Registered Successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: "Error saving user" });
  }
});

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});