const Event = require('../model/event.model');
const validateEventData = require('../utils/Validation');

exports.getAllEvent = async (req, res) => {
    try {
        const allEvents = await Event.find({});
        if (!allEvents || allEvents.length == 0)
            return res.status(400).json({ message: 'NO events found' });

        return res.status(200).json({ message: 'All events fteched successfully', allEvents });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

exports.createEvent = async (req, res) => {
    try {
        const { title, date, time, description } = req.body;
        if (!title || !date || !time || !description)
            return res.status(400).json({ message: 'Fill all the fields' });

        const event = new Event(title, date, time, description);
        await event.save();
        res.status(201).json({ message: 'Event created successfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

exports.updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || id <= 0)
            return res.status(400).json({ message: 'Not a valid user id' });
        
        const { title, date, time, description } = req.body;
        const validateError = validateEventData(title, date, time, description);
        if (validateError)
            return res.status(400).json({ error: validateError });

        await Event.findByIdAndUpdate(userID, { title, date, time, description });

        return res.status(200).json({ message: 'Event updated successfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

exports.deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id)
            return res.status(400).json({ message: 'Not a valid user id' });

        await Event.findByIdAndDelete(id);
        return res.status(200).json({ message: 'Event Deleted ssuccessfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

exports.registerEventController = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || id <= 0)
            return res.status(400).json({ message: 'Not a valid user id' });

        const event = Event.findById({ id });
        if (!event)
            return res.status(400).json({ error: 'No events found' });

        if (event.participants.includes(id))
            return res.status(400).json({ message: 'Already registered' });
        
        await Event.findByIdAndUpdate({
            id ,
            $push: { participants: id }
        });
        return res.status(200).json({ message: 'User register for the event successfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}