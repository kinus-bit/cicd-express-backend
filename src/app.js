const express = require('express');

const app = express();

app.use(express.json());

// Welcome endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to our Student API"
    });
});

// Health check endpoint
app.get("/health", (req,res) => {
    res.status(200).json({
        status: "ERROR",
        message: "API is running"
    });
});

// Get all students
app.get("/students", (req,res) => {
    const students = [
        {id: 1, name: "Allan", course: "Computer Science"},
        {id: 2, name: "Mary", course: "Data Science"}
    ];

    res.status(200).json(students);
});

module.exports = app;