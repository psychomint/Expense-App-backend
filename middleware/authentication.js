const jwt = require('jsonwebtoken');
const users = require('../models/index');

const authentication = (req, res, next) => {
    try{
        console.log("Auth ✅");
        next();
    }
    catch(err){
        console.log(err);
    }
}

module.exports = {
    authentication,
}