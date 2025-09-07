const jwt = require('jsonwebtoken');

const authMiddleware = async(req,res,next) => {
    try {

        const Bearertoken = req.headers['authorization'];

        if (!Bearertoken) {
            return res.status(401).json({ success:false, message:"Token needed" });
        }

        const token = Bearertoken.split(' ')[1];
        if(!token) {
            return res.status(401).json({ success:false, message:"Token needed" });
        }

        const verify = jwt.verify(token,process.env.JWT_SECRET);

        req.user = verify;
        next();

    }catch(err) {
        return res.status(401).json({
            success:false,
            message:"Unauthorized user"+err.message
        })
    }
}

module.exports = { authMiddleware };