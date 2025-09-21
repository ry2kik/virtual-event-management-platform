require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const userRouter = require('./Routes/user.route.js');
const eventRouter = require('./Routes/event.route.js');

app.use(express.json());
const port = process.env.PORT || 3000;
app.use(express.urlencoded({ extended: true }));

app.use('/users', userRouter);
app.use('/events', eventRouter);

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log('Successfully connected to the DB');
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something wrong happened: ', err);
        }
        console.log(`You are listening at port number ${ port }.....`);
    });
}).catch(err => {
    console.log('Error in connecting to the DB: ', err);
})


module.exports = app;