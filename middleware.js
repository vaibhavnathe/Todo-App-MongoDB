const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    const token = req.headers.token;
    if(!token){
        res.status(403).json({
            message : "You are not logged in"
        });
        return;
    }

    const decoded = jwt.verify(token, "secret_123");
    const userId = parseInt(decoded.id);  // comes in string , need to convert into int

    if(userId){
        req.userId = decoded.userId;
        next();
    }
    else{
        res.status(403).json({
            message : "Invalid token or not found"
        })
        return;
    }

    
};

module.exports = {
    authMiddleware: authMiddleware
};