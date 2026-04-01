const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const path = require('path');

const moviesRoutes = require('./routes/movies');

mongoose.connect('mongodb+srv://dbUser:3nWqV3mtS7Ie9jyQ@cluster0.bijfjx4.mongodb.net/?appName=Cluster0')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.log('Error connecting to MongoDB', err);
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index");
});

app.use('/movies', moviesRoutes);

app.listen(port, () => {
    console.log(`Server is running on port 'http://localhost:${port}'`);
});