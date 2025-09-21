const express = require('express');
const router = express.Router();
const { signupController, loginController } = require('../Controller/user.controller');

router.post('/register', signupController);
router.post('/login', loginController);

module.exports = router;