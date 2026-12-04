const express = require("express");
const app = express();

// Home route
app.get("/", (req, res) => {
    res.send("<h1>Welcome to my Web App!</h1>");
});

// Health route
app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK" });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});