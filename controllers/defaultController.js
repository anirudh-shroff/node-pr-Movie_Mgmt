const path = require('path');
const { Movie } = require('../models/movieModel');
const fs = require('fs');

const renderIndex = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.render('index', { movies });
  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong');
  }
};

const renderEditPage = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.render('editMovie', { movie });
  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong');
  }
};

const renderAddMovie = (req, res) => {
  res.render('addMovie');
};

const addMovie = async (req, res) => {
  try {
    const movie = await Movie.create({ ...req.body, poster: `/uploads/${req.file.filename}` });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Upload Failed');
  }
};

const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.redirect('/');
    if (movie.poster) {
      const posterPath = path.join(process.cwd(), 'public', movie.poster);
      fs.unlink(posterPath, err => {
        if (err) console.error(err);
      });
    }
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong');
  }
};

const editMovie = async (req, res) => {
  try {
    const { name, genre, releaseYear } = req.body;
    const updatedData = {
      name,
      genre,
      releaseYear
    };
    if (req.file) {
      const { poster: oldPoster } = await Movie.findById(req.params.id).select('poster');
      if (oldPoster) {
        const oldPosterPath = path.join(process.cwd(), 'public', oldPoster);
        fs.unlink(oldPosterPath, err => {
          if (err) console.error(err);
        });
      }
      const newPoster = `/uploads/${req.file.filename}`;
      updatedData.poster = newPoster;
    }
    await Movie.findByIdAndUpdate(req.params.id, updatedData);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong');
  }
};

module.exports = { renderIndex, renderAddMovie, addMovie, deleteMovie, renderEditPage, editMovie };
