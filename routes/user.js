const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();
const users = require('../data/users');
const jwt = require('jsonwebtoken');
const session = require('express-session');

router.get('/', auth, (req, res)=> {
    res.json(users.map(user => ({username: user.username})));
});

router.post('/register', (req, res) => {
    if (!req.body) {
        return res.status(400).send('Please provide username and password!');
    };
    const {username, password} = req.body;
    if (users.find(user => user.username === username)) {
        return res.status(400).send('User already exists');
    } else {
        users.push({username, password});
        return res.status(201).send('User registered successfully');
    };
    });

router.post('/login', (req, res) => {
    if (!req.body) {
        return res.status(400).send('Please provide username and password!');
    };
    const {username, password} = req.body;
    const user = users.find(user => user.username === username && user.password === password);
    if (!user) {
        return res.status(401).send('Invalid credentials');
    } else { 
        const token = jwt.sign({username}, 'my_jwt_secret', {expiresIn: '1h'});
        req.session.token = token;
        return res.status(200).send('Login successful');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send('Could not log out.');
        } else {
            return res.status(200).send('Logout successful');
        }});
});

module.exports = router;