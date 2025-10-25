const usersModel = require('../models/users');
const bcrypt = require('bcrypt');
const saltRounds = 10;
const jwt = require('jsonwebtoken');


const generateAccessToken = (id,name) => {
  return jwt.sign({userId:id, name:name},"a-string-secret-at-least-256-bits-long",)
}

const postUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user already exists
    const userExist = await usersModel.findOne({ where: { email } });
    if (userExist) {
      return res.status(400).json({ error: "User already registered" });
    }

    bcrypt.genSalt(saltRounds, function (err, salt) {
        bcrypt.hash(password, salt, async function (err, hash) {
            const userInfo = await usersModel.create({
                name,
                email,
                password:hash,
                totalExpense:0
              });
              if(!userInfo){
                  return res.status(500).send("Unable to store in DB");
                }
              res.status(201).json(userInfo);
        });
    });

  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
  }
};

const loginUser = async (req,res) => {
  try{
  const { email, password } = req.body;
  const findUser = await usersModel.findOne({where:{email}})
  if (!findUser) {
      return res.status(400).json({ error: "User is not registered" });
    }
  const validUser = await usersModel.findOne({
    where:{
      email
    }
  })
  if(!validUser) return res.status(500).send("Unable to find in DB");
  bcrypt.compare(password, validUser.password, function(err, result) {
    if(err) {
      return res.status(500).json({ error: "Error while checking password" });
    }
    if(result === true){
      const gAT = generateAccessToken(findUser?.id, findUser?.name);
      console.log('token ',"loginUser", gAT)
      return res.status(200).json(gAT);
    }
    else return res.status(400).json({ error: "Invalid credentials" });
  });
  //res.status(200).json(validUser);
  }
  catch(err){
    console.log(err);
    res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
  }
}

module.exports = {
    postUser,
    loginUser
}