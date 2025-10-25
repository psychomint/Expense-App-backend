
// exports.getPaymentPage = (req,res) => {
//     res.sendFile(path.join(__dirname,"../views/index.html"));
// }

const { payment, users } = require("../models");
const { createOrder, getPaymentStatus } = require("../services/paymentServices");
const jwt = require('jsonwebtoken');

exports.processPayment = async (req,res) => {
    const orderId = "ORDER-" + Date.now();
    const orderAmount = 2000;
    const orderCurrency = "INR";
    // const customerId = "1";
    const customerPhone = "9876504321";
    try{
        // Create an order in cashfree and get the payment session ID
        //const {userId} = req.params;
        const customerId = req.user?.userId;
        console.log("customerId", "processPayment",customerId)
        //const customerId = jwt.verify(userId,"a-string-secret-at-least-256-bits-long",)?.userId;
        const paymentSessionId = await createOrder(
            orderId,
            orderAmount,
            orderCurrency,
            customerId,
            customerPhone
        );

        //Save payment details to the database
        await payment.create({
            orderId,
            paymentSessionId,
            orderAmount,
            orderCurrency,
            paymentStatus: "Pending",
            userId:customerId
        });

        res.json({paymentSessionId,orderId});

    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"error processing payment"})
    }
}

exports.updatePaymentStatus = async (req, res) => {
  try {
    const { paymentSessionId:orderId } = req.params; // from route /payment-status/:orderId
    const {userId} = req.query;
    console.log(userId);
    // Call service (Cashfree API)
    const orderStatus = await getPaymentStatus(orderId);

    // Update DB
    await payment.update(
      { paymentStatus: orderStatus },
      { where: { orderId } }
    );
    await users.update({ isPremium: true }, { where: { id: userId } });
    console.log({ orderId, paymentStatus: orderStatus })
    return res.redirect("http://localhost:1234/expense");
    //return res.json({ orderId, paymentStatus: orderStatus });
  } catch (err) {
    console.error("Error updating payment status:", err.message);
    res.status(500).json({ error: "Failed to update payment status" });
  }
};

exports.verifyPremium = async (req,res) => {
  try{
  //const {userId} = req.params;
  const customerId = req.user?.userId;
  //const customerId = jwt.verify(userId,"a-string-secret-at-least-256-bits-long",)?.userId;
  const successPayment = await payment.findAll({
    where:{
      userId:customerId,
      paymentStatus: 'Success'
    }
  });
  if(successPayment.length > 0){
    

    return res.json({ isPremium: true });
  }
  // if(
  //   paymentInfo.filter((payment) => (
  //     payment.paymentStatus === 'Success'
  //   )).length > 0
  // ){
  //   console.log(paymentInfo);
  //   return res.json({ isPremium: true });
  // }
  return res.json({ isPremium: false });
  }
  catch(err){
    console.error("Error verifying premium:", err.message);
    res.status(500).json({ error: "Failed to verify premium" });
  }

}