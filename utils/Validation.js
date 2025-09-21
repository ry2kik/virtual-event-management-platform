const validator = require('validator');

const validateData = (req) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
        throw new Error("Fill all the fields");
        
    if (!validator.isEmail(email))
        throw new Error("Not a valid email address");
        
    if (!validator.isStrongPassword(password))
        throw new Error("Not a strong password");
}

const validateEventData = (title, time, date, description) => {
    if (title.trim == "" || typeof title != String || title == undefined)
        return "title is required and must be a non empty string";
    if (time == undefined || typeof time != String || time.trim == "")
        return "Time is required and must be a non empty string";
    if (date.trim == "" || typeof date != String || date == undefined)
        return "Date is required and must be a non empty string";
    if (description == undefined || typeof description != String || description.trim == "")
        return "Description is required and must be a non empty string";

    return null;
}

module.exports = {
    validateData,
    validateEventData
};