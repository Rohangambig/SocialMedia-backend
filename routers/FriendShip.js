const {sendRequest} = require('../controllers/FriendShip');
const {authMiddleware} = require('../middleware/user');

const express = require('express');

const routers = express.Router();

routers.post('/send-request/:userId',authMiddleware,sendRequest);

module.exports = routers;