// xsmtpsib-086d20f19f9ceebd4ff21ec9e95c2fe69c1d6937066e654a31c74ea82e12fdf6-JB4Y5EKRzTLSjtcM
// mailerControllers.js
var Sib = require('sib-api-v3-sdk');
const { forgetPassword, users } = require('../models');
var client = Sib.ApiClient.instance;

const mailer = async (req, res) => {
  try {
    const {email} = req.body;

    const apiKey = client.authentications['api-key'];
    apiKey.apiKey = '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';
    const tranEmailApi = new Sib.TransactionalEmailsApi();

    const findUser = await users.findOne({where:{
        email:email
    }})

    if(findUser){
        const genpasswordId = await forgetPassword.create({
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
                    <a href="http://localhost:1234/user/forget-change-password/${genpasswordId?.id}" class="btn">
                    Reset Your Password
                    </a>
                </div>
                <div class="footer">
                    If the button doesn’t work, copy and paste this link in your browser:<br/>
                    <a href="http://localhost:1234/user/forget-change-password/${genpasswordId?.id}">
                    http://localhost:1234/user/forget-change-password/${genpasswordId?.id}
                    </a>
                </div>
                </div>
            </body>
            </html>
            `

        });
        //console.log(info);
        res.status(200).json(info?.statusCode);
        //res.status(200).send('✅ Email sent successfully');
    }

    else{
        throw new Error('User does not exist');
    }
    
  } catch (error) {
    console.error(error);
    return res.json({ message: err, sucess: false });
  }
};

module.exports = mailer;
