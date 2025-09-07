const FriendShip = require('../models/Friendship');
const User = require('../models/User');

const sendRequest = async(req,res) => {
    try {

        const { userId } = req.params;

        if(!userId) {
            return res.status(400).json({
                success:false,
                message:'user id is not available in the parameter'
            })
        }

        const findUser = await User.findById(userId);
        if(!findUser) {
            return res.status(404).json({
                success:false,
                message:"userid does not exists"
            })
        }

        if (req.user.id.toString() === userId) {
            return res.status(400).json({
                success: false,
                message: "You cannot send a friend request to yourself"
            });
        }

        const existing = await FriendShip.findOne({
            $or:[
                {user_id1:req.user._id,user_id2:userId},
                {user_id1:userId,user_id2:req.user.id}
            ]
        })

        if(existing) 
            return res.status(409).json({
                success:false,
                message:"user already in friendlist"    
            })

        const addFriend = await FriendShip.create({
            user_id1:req.user._id,user_id2:userId
        })

        return res.status(201).json({
            success:true,
            message:'request sent',
            data:addFriend
        })

    }catch(err) {
        return res.status(500).json({
            success:false,
            message:"internal server error"+err.message
        })
    }
}

module.exports = {
    sendRequest
}