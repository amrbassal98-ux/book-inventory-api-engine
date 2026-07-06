require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const helmet = require('helmet');
const booksRoutes = require('./routes/books');
const router = express.Router();
const userRoutes = require('./routes/user');
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
}));

app.use('/', router);
app.use('/users', userRoutes);
app.use('/books', booksRoutes);

router.get('/', (req, res) => {
    res.send('Welcome to the home page, please loging by visiting /users/login, or register by visiting /users/register');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
