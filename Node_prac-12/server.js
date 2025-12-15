const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Path to db.json
const dbPath = path.join(__dirname, 'db.json');

/**
 * Ensure db.json exists
 */
const ensureDBFile = () => {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
    }
};

/**
 * Read movies safely
 */
const readMovies = () => {
    ensureDBFile();
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
};

/**
 * Write movies safely
 */
const writeMovies = (movies) => {
    fs.writeFileSync(dbPath, JSON.stringify(movies, null, 2));
};

// ================= ROUTES =================

// GET all movies
app.get('/get-movies', (req, res) => {
    try {
        const movies = readMovies();
        res.status(200).json(movies);
    } catch (err) {
        res.status(500).json({ message: 'Failed to read movies' });
    }
});

// ADD a movie
app.post('/add-movie', (req, res) => {
    try {
        const { id, title, year } = req.body;

        if (!id || !title || !year) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const movies = readMovies();

        const exists = movies.find(movie => movie.id == id);
        if (exists) {
            return res.status(409).json({ message: 'Movie ID already exists' });
        }

        movies.push({ id, title, year });
        writeMovies(movies);

        res.status(201).json({
            message: 'Movie added successfully',
            movie: { id, title, year }
        });
    } catch (err) {
        res.status(500).json({ message: 'Failed to add movie' });
    }
});

// UPDATE a movie
app.put('/update-movie/:id', (req, res) => {
    try {
        const movieId = req.params.id;
        const { title, year } = req.body;

        if (!title && !year) {
            return res.status(400).json({ message: 'Nothing to update' });
        }

        const movies = readMovies();
        const index = movies.findIndex(movie => movie.id == movieId);

        if (index === -1) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        movies[index] = {
            ...movies[index],
            title: title ?? movies[index].title,
            year: year ?? movies[index].year
        };

        writeMovies(movies);

        res.json({
            message: 'Movie updated successfully',
            movie: movies[index]
        });
    } catch (err) {
        res.status(500).json({ message: 'Failed to update movie' });
    }
});

// DELETE a movie (BONUS)
app.delete('/delete-movie/:id', (req, res) => {
    try {
        const movieId = req.params.id;

        const movies = readMovies();
        const filtered = movies.filter(movie => movie.id != movieId);

        if (movies.length === filtered.length) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        writeMovies(filtered);

        res.json({ message: 'Movie deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to delete movie' });
    }
});

// ================= SERVER =================

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});