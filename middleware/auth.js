const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const token = req.session.token;
    if (!token) {
        return res.status(401).send('Unauthorized');
    } else {
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(403).send('Invalid token');
            } else {
                req.user = decoded.username;
                next();
            }
        });
    }
};

module.exports = auth;
