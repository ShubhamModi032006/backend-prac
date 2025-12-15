const fs = require("fs");

// Helper function to read movies from JSON file
const readMovies = () => {
    try {
        return JSON.parse(fs.readFileSync("movies.json", "utf-8"));
    } catch (err) {
        throw new Error("Failed to read movies");
    }
};

// Helper function to write movies to JSON file
const writeMovies = (movies) => {
    try {
        fs.writeFileSync("movies.json", JSON.stringify(movies));
    } catch (err) {
        throw new Error("Failed to write movies");
    }
};

// Validate movie data
const validateMovieData = (tittle, year, genre) => {
    if (!tittle || !year || !genre) {
        return { valid: false, message: "All fields are required...." };
    }

    if (typeof tittle !== "string" || typeof year !== "number" || typeof genre !== "string") {
        return { valid: false, message: "Invalid data types...." };
    }

    return { valid: true };
};

// Add a new movie
const addMovie = (req, res) => {
    try {
        const { tittle, year, genre } = req.body;

        // Validate input
        const validation = validateMovieData(tittle, year, genre);
        if (!validation.valid) {
            return res.status(400).json({ message: validation.message });
        }

        // Read existing movies
        const movies = readMovies();

        // Create new movie
        const newmovie = { id: Date.now(), tittle, year, genre };
        movies.push(newmovie);

        // Write updated movies
        writeMovies(movies);

        return res.status(201).json({ message: "Movie added successfully", movie: newmovie });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error...." });
    }
};

// Get all movies
const getMovies = (req, res) => {
    try {
        const movies = readMovies();
        res.status(200).json({ MOVIES: movies });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error...." });
    }
};

module.exports = { addMovie, getMovies };
