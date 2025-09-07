const mongoose = require('mongoose');

const friendshipSchema = new mongoose.Schema({
    user_id1:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    user_id2:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    status:{
        type:String,
        enum:['pending','accepted','block'],
        default:'pending'
    }
},{timestamps:true});

module.exports = mongoose.model('FriendShip',friendshipSchema);