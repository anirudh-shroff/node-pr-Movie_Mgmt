const {
  renderIndex,
  renderAddMovie,
  addMovie,
  deleteMovie,
  editMovie,
  renderEditPage
} = require('../controllers/defaultController');
const { upload } = require('../middleware/uploadMiddleware');

const defaultRouter = require('express').Router();

defaultRouter.get('/', renderIndex);
defaultRouter.get('/movies/add', renderAddMovie);
defaultRouter.post('/movies/add', upload.single('poster'), addMovie);
defaultRouter.get('/movies/delete/:id', deleteMovie);
defaultRouter.get('/movies/edit/:id', renderEditPage);
defaultRouter.post('/movies/edit/:id', upload.single('poster'), editMovie);

module.exports = { defaultRouter };
