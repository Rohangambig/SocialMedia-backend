require('dotenv').config();
const express = require('express');
const app = express();

const connectDB = require('./database/db');

// importing all routers function
const userRoutes = require('./routers/User')
const friendShipRoutes = require('./routers/FriendShip');

// database connection
connectDB();

// middleware -> express middlware to parse the json object
app.use(express.json());

// Router section
app.use('/user',userRoutes);
app.use('/friend',friendShipRoutes);

const port = process.env.PORT || 5001
app.listen(port,() => {
    console.log("Server is listening...");
})