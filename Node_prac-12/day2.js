const express = require("express");
const movieRoutes = require("./routes/movies");

const app = express();

app.use(express.json());

// Use movie routes
app.use("/movies", movieRoutes);

app.listen(3000, () => {
    console.log("server http://localhost:3000");
});


