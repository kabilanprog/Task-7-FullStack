const express = require("express");
const axios = require("axios");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = 3000;

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 5,
  message: "Too many requests. Please try again after 1 minute."
});

app.use(limiter);
app.use(express.static("public"));

app.get("/api/github", async (req, res) => {
  try {
    const response = await axios.get("https://api.github.com/users/octocat");
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data from GitHub API" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
