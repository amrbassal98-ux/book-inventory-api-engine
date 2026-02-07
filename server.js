const express = require('express');
const session = require('express-session');
const booksRoutes = require('./routes/books');
const router = express.Router();
const userRoutes = require('./routes/user');
const app = express();

app.use(express.json());
app.use(session({
    secret: "my_secret_key",
    resave: false,
    saveUninitialized: true,
}));

app.use('/', router);
app.use('/users', userRoutes);
app.use('/books', booksRoutes);

router.get('/', (req, res)=> {
    res.send('Welcome to the home page, please loging by visiting /users/login, or register by visiting /users/register');
});

const port = 5000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});