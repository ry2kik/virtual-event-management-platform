const express = require('express');
const router = express.Router();
const { validatingUser, requiredRole } = require('../middleware/auth');
const { getAllEvent, createEvent, updateEvent, deleteEvent, registerEventController } = require('../Controller/event.controller');

router.post('/events/:id/register', registerEventController);
router.get('/events', getAllEvent);
router.post('/', validatingUser, requiredRole, createEvent);
router.put('/:id', validatingUser, requiredRole, updateEvent);
router.delete('/:id', validatingUser, requiredRole, deleteEvent);

module.exports = router;
