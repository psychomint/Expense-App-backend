const {forgetPassword :forgetPasswordModel,users} = require('../models/index')
const bcrypt = require('bcrypt');
const saltRounds = 10;



const forgetPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { password } = req.body;

    // check if valid forgetPassword entry exists
    const forgetPasswordInfo = await forgetPasswordModel.findOne({
      where: {
        id,
        isActive: true,
      },
    });

    if (!forgetPasswordInfo) {
      return res.status(400).json({ error: "Invalid or expired reset link" });
    }

    // hash password with async/await
    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(password, salt);

    // update user's password
    await users.update(
      { password: hash },
      { where: { id: forgetPasswordInfo.userId } }
    );

    // deactivate the reset link
    await forgetPasswordModel.update(
      { isActive: false },
      { where: { id } }
    );

    return res.status(200).json("Your password has been changed successfully");
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
  }
};


module.exports = {
    forgetPassword,

}