const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { use } = require('react');

const userRegister = async(req,res) => {
    try {

        const { username, email,password } = req.body;
        const userName = await User.findOne({username:username});
        
        if(userName) 
            return res.status(409).json({
                success:false,
                message:'username is already exists'
            })

        const userEmail = await User.findOne({email:email});
        if(userEmail) 
            return res.status(409).json({
                success:false,
                message:'email id is already exists'
            })
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = await User.create({
            username, email,password:hashedPassword
        })

        res.status(200).json({
            success:true,
            message:'user registered successfully',
            data:newUser
        })

    }catch(err) {
        res.status(400).json({
            success:false,
            message:"Internal server error"
        })
    }
}

const userLogin = async(req,res) => {
    try {

        const {email,password} = req.body;

        const user = await User.findOne({email:email});

        if(!user) {
            res.status(402).json({
                success:false,
                message:'user not found'
            })
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) 
            res.status(402).json({
                success:false,
                message:'incorrect password'
            })
        
        const token = jwt.sign({
            id:user._id,
            email:user.email
        },process.env.JWT_SECRET,{expiresIn:'1hr'})

        
        return res.status(201).json({
            success:true,
            message:'user login successfully',
            token:token
        })

    }catch(err) {
        res.status(400).json({
            success:false,
            message:'Internal server error'
        })
    }
}

module.exports = { userRegister, userLogin};