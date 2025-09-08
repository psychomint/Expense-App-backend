const usersModel = require('../models/users');

const postUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user already exists
    const userExist = await usersModel.findOne({ where: { email } });
    if (userExist) {
      return res.status(400).json({ error: "User already registered" });
    }

    // create new user
    const userInfo = await usersModel.create({
      name,
      email,
      password
    });

    if (!userInfo) {
      return res.status(500).send("Unable to store in DB");
    }

    res.status(201).json(userInfo); // return created user
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
  }
};

const getUser = async (req,res) => {
  try{
  const { email, password } = req.body;
  const findUser = await usersModel.findOne({where:{email}})
  if (!findUser) {
      return res.status(400).json({ error: "User is not registered" });
    }
  const validUser = await usersModel.findOne({
    where:{
      email,
      password
    }
  })
  if(!validUser) return res.status(500).send("Unable to find in DB");
  res.status(200).json(validUser);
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
    getUser
}