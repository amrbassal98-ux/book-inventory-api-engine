const express = require('express');
const router = express.Router();
const books = require('../data/books');
const auth = require('../middleware/auth');

router.get('/', (req, res) => {
    let results = books;
    if (req.query.author) {
        results = results.filter(b => b.author.toLowerCase().includes(req.query.author.toLowerCase()));
    }
    if (req.query.title) {
        results = results.filter(b => b.title.toLowerCase().includes(req.query.title.toLowerCase()));
    }
    if (results.length === 0) {
        return res.status(404).send('No books found matching the criteria');
    }
    res.json(results);
});

router.get('/:isbn', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        res.json(book);
    } else {
        res.status(404).send('Book not found');
    }
});

router.get('/:isbn/reviews', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        res.json(book.reviews);
    } else {
        res.status(404).send('Book not found');
    };
});

router.post('/:isbn/reviews', auth, (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (!book) {
        return res.status(404).send('Book not found');
    } else {
        const username = req.user;
        const review = req.body.review;
        if (!review) {
            return res.status(400).send('Please provide a review');
        } else {
            book.reviews[username] = review;
            return res.status(200).send('Review added successfully');
        };

    };
});
module.exports = router;

