const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        require: true,
        unique: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        trim: true
    },

    role: {
        type: String,
        enum: ['organizer', 'attendee'],
        default: 'attendee'
    }
});

userSchema.methods.getJWT = async function() {
    const token = await jwt.sign({ _id: this._id }, process.env.PRIVATE_KEY, {
        expiresIn: '1h'
    });

    return token;
}

module.exports = mongoose.model('eventUser', userSchema);