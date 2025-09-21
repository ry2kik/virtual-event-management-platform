const jwt = require('jsonwebtoken');
const User = require('../model/user.model');
const JWT_SECRET = process.env.PRIVATE_KEY;

exports.validatingUser = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token)
            return res.status(401).json({ message: 'Token is missing' });

        const verifyToken = jwt.verify(token, JWT_SECRET);
        const { _id } = verifyToken;

        const user = await User.findOne({ _id });
        if (!user)
            return res.status(401).json({ message: 'User not found' });

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Error in authenticating user: ', error });
    }
}

exports.requiredRole = (req, res, next) => {
    if (!req.user) return req.status(401).json({ message: 'Not authenticated' });
    if (req.user.role !== 'organizer') return res.status(403).json({ message: 'Forbidden' });
    next();
}

