const bcrypt = require('bcrypt');
const User = require('../model/user.model');
const validateData = require('../utils/Validation');
const { sendRegistrationEmail } = require('../utils/email');

exports.signupController = async (req, res) => {
    try {
        validateData(req);
        const { name, email, password, role } = req.body;

        // TODO Checking user alreday exist or not
        const exists = await User.findOne({ email });
        if (exists)
            return res.json({ message: 'User already existed.' });

        // TODO Adding saltRound and making hashPassword
        const saltRound = parseInt(process.env.SALT_ROUND);
        const genSalt = bcrypt.genSaltSync(saltRound)
        const hashPassword = bcrypt.hashSync(password, genSalt);

        // TODO Creating new User and saving it in the DB
        const user = new User({ name, email, password: hashPassword, role });
        await user.save();
        await sendRegistrationEmail(user.email, user.name);
        return res.json({ message: 'New user added successfully' });
    } catch (error) {
        return res.json({ message: error.message });
    }
}

exports.loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        // TODO Checking all fields available or not
        if (!email || !password) {
            return res.json({ message: 'All the fields required' });            
        }

        // TODO Checking user alreday exist or not
        const existingUser = await User.findOne({ email });
        if (!existingUser)
            return res.json({ message: "User doesn't exists" });

        // TODO Compare password
        const isValidPassword = await bcrypt.compare(password, existingUser.password);
        if (!isValidPassword) {
            return res.json({ message: 'Not a valid password' });
        }

        const token = await existingUser.getJWT();
        return res.send({ message: 'Login successful!', token: token });
    } catch (error) {
        return res.json({ message: error.message });
    }
}