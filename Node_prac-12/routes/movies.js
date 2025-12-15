const express = require("express");
const router = express.Router();
const { addMovie, getMovies } = require("../controller/movieController");

// Routes
router.post("/add-movie", addMovie);
router.get("/", getMovies);

module.exports = router;
