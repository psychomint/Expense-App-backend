const jwt = require('jsonwebtoken');
const users = require('../models/index');
require('dotenv').config();

const authentication = (req, res, next) => {
    console.log("Authentication Middleware start")
    let token = req.headers['authorization'];
        if(!token || !token.startsWith('Bearer ')){
            return res.status(401).json({ error: 'Access denied: No token provided' });
        }
    token = token.split(' ')[1];
    try{
        console.log("Received Token", token);
        const decoded = jwt.verify(token,process.env.SECRET_KEY);
        console.log("Decoded JWT:", decoded);
        req.user = {
            userId:decoded?.userId,
            name:decoded?.name
        }
        // console.log(req.user)
        next();
        console.log("Authentication Middleware end")
    }
    catch(err){
        console.log(err);
    }
}

module.exports = {
    authentication,
}