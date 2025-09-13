const {forgetPassword :forgetPasswordModel,users} = require('../models/index')
const bcrypt = require('bcrypt');
const saltRounds = 10;
var Sib = require('sib-api-v3-sdk');
var client = Sib.ApiClient.instance;

const forgotPassword = async (req,res) => {
  try {
    const {email} = req.headers;

    const apiKey = client.authentications['api-key'];
    apiKey.apiKey = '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';
    const tranEmailApi = new Sib.TransactionalEmailsApi();

    const findUser = await users.findOne({where:{
        email:email
    }})

    if(findUser){
        const genpasswordId = await forgetPasswordModel.create({
        userId:findUser?.id,
        isActive:true,
        })

        //console.log(genpasswordId);

        const info = await tranEmailApi.sendTransacEmail({
        sender: { email: 'bkshukla229@gmail.com', name: 'Expense Tracker' },
        to: [{ email: email }],
        subject: '🔑 Reset Your Password',
        htmlContent: `
            <html>
            <head>
                <style>
                body {
                    font-family: 'Inter', Arial, sans-serif;
                    background-color: #f9fafb;
                    margin: 0;
                    padding: 0;
                    color: #333;
                }
                .container {
                    max-width: 600px;
                    margin: 40px auto;
                    background: #ffffff;
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                }
                .header {
                    background: linear-gradient(135deg, #6366f1, #8b5cf6);
                    color: white;
                    padding: 30px;
                    text-align: center;
                }
                .header h1 {
                    margin: 0;
                    font-size: 26px;
                    font-weight: 700;
                }
                .content {
                    padding: 30px;
                    text-align: center;
                }
                .content h2 {
                    color: #111827;
                    font-size: 22px;
                    margin-bottom: 12px;
                }
                .content p {
                    font-size: 15px;
                    color: #4b5563;
                    line-height: 1.7;
                    margin-bottom: 24px;
                }
                .btn {
                    display: inline-block;
                    padding: 14px 32px;
                    background: linear-gradient(135deg, #6366f1, #8b5cf6);
                    color: white !important;
                    font-weight: 600;
                    border-radius: 10px;
                    text-decoration: none;
                    font-size: 15px;
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 15px rgba(99, 102, 241, 0.4);
                }
                .footer {
                    background: #f3f4f6;
                    padding: 20px;
                    font-size: 13px;
                    color: #6b7280;
                    text-align: center;
                }
                .footer a {
                    color: #6366f1;
                    text-decoration: none;
                }
                </style>
            </head>
            <body>
                <div class="container">
                <div class="header">
                    <h1>Expense Tracker</h1>
                </div>
                <div class="content">
                    <h2>Password Reset Request</h2>
                    <p>
                    We received a request to reset your password. Click the button below to set a new password.<br/>
                    If you didn’t request this, you can safely ignore this email.
                    </p>
                    <a href="http://localhost:3000/password/reset-password/${genpasswordId?.id}" class="btn">
                    Reset Your Password
                    </a>
                </div>
                <div class="footer">
                    If the button doesn’t work, copy and paste this link in your browser:<br/>
                    <a href="http://localhost:3000/password/reset-password/${genpasswordId?.id}">
                    http://localhost:3000/password/reset-password//${genpasswordId?.id}
                    </a>
                </div>
                </div>
            </body>
            </html>
            `

        });
        console.log(info);
        res.status(200).json({ message: "✅ Email sent successfully", messageId: info?.messageId, sucess: false });
        //res.status(200).send('✅ Email sent successfully');
    }

    else{
        throw new Error('User does not exist');
    }
    
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err?.message, sucess: false });
  }
}


const resetpassword = async (req, res) => {
  try {
    const { id } = req.params;
    //const { password } = req.body;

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


    // deactivate the reset link
    await forgetPasswordModel.update(
      { isActive: false },
      { where: { id } }
    );
    res.status(200).send(`<html>
                                    <script>
                                        function formsubmitted(e){
                                            e.preventDefault();
                                            console.log('called')
                                        }
                                    </script>

                                    <form action="/password/updatepassword/${id}" method="get">
                                        <label for="newpassword">Enter New password</label>
                                        <input name="newpassword" type="password" required></input>
                                        <button>reset password</button>
                                    </form>
                                </html>`
                                )
    res.end()
    //return res.status(200).json("Your password has been changed successfully");
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
  }
};

const updatepassword = async (req, res) => {

    try {
        const { newpassword } = req.query;
        const { resetpasswordid } = req.params;
        const forgotpwInfo = await forgetPasswordModel.findOne({ where : { id: resetpasswordid }});
        const userInfo = await users.findOne({where: { id : forgotpwInfo.userId}})
        
        if(userInfo){
            // hash password with async/await
            const salt = await bcrypt.genSalt(saltRounds);
            const hash = await bcrypt.hash(newpassword, salt);

            // update user's password
            const updateLines = await users.update(
              { password: hash },
              { where: { id: forgotpwInfo.userId } }
            );
            console.log(updateLines);
            res.status(201).json({message: 'Successfuly update the new password'})
        }
        else{
          return res.status(404).json({ error: 'No user Exists', success: false})
        }
    } catch(error){
        return res.status(403).json({ error, success: false } )
    }

}

module.exports = {
    resetpassword,
    forgotPassword,
    updatepassword
}