const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const eventSchema = new Schema({
    date: {
        type: String,
        required: true,
        unique: true
    },

    time: {
        type: String,
        required: true,
        unique: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    participants: {
        type: [Schema.Types.ObjectId]
    }
});

module.exports = mongoose.model('Event', eventSchema);