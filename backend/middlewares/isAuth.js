const jwt = require('jsonwebtoken');

const isAuth = (req, res, next) => {

    try {
        let token = req.cookies.token;
        if(!token){
            return res.status(400).json({ message: "Unauthorized" });
        }

        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        if(!verifyToken){
            return res.status(400).json({ message: "Unauthorized" });
        }

        req.userId = verifyToken.userId;
        next();

    } catch (error) {
        res.status(500).json({ message: "Authentication failed", error: error.message });
    }
}

module.exports = isAuth;