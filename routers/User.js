const express = require('express');
const { userRegister, userLogin} = require('../controllers/User')

const routers = express.Router();

routers.post("/register",userRegister);
routers.post('/login',userLogin);

module.exports = routers;