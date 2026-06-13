require('dotenv').config();
const express = require('express');
const { db } = require('./config/dbConfig');
const { defaultRouter } = require('./routes/defaultRoutes');

db();

const app = express();

const port = process.env.PORT || 4050;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use('/', defaultRouter);
app.set('view engine', 'ejs');

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
