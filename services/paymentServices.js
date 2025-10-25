import { Cashfree, CFEnvironment } from "cashfree-pg"; 

const cashfree = new Cashfree(CFEnvironment.SANDBOX, "TEST430329ae80e0f32e41a393d78b923034", "TESTaf195616268bd6202eeb3bf8dc458956e7192a85");

export const createOrder = async (
    orderId,
    orderAmount,
    orderCurrency = 'INR',
    customerId,
    customerPhone
) => {
    try{
        const expiryDate = new Date(Date.now() + 30 * 60 * 1000);
        const formattedExpiryDate = expiryDate.toISOString();
        const request = {
            order_amount: orderAmount,
            order_currency: orderCurrency,
            order_id: orderId,
            customer_details: {
                customer_id: customerId,
                customer_phone: customerPhone,
                // customer_name: "Harshith",
                // customer_email: "test@cashfree.com"
            },
            order_meta: {
                "return_url": `http://localhost:3000/payment/payment-status/${orderId}?userId=${customerId}`,
                payment_methods: "cc,dc,upi"
            },
            order_expiry_time : formattedExpiryDate,
        };
        const response = await cashfree.PGCreateOrder(request);
        return response.data.payment_session_id
    }
    catch(err){
        console.log("Error creating order",err.message);
    }
};
 

export const getPaymentStatus = async (orderId) => {
  try {
    //const { paymentSessionId:orderId } = req.params; // agar URL me hai /payment-status/:orderId

    const response = await cashfree.PGOrderFetchPayments(orderId);

    let getOrderResponse = response?.data;
    let orderStatus;

    if (getOrderResponse.some(tx => tx.payment_status === "SUCCESS")) {
      orderStatus = "Success";
    } else if (getOrderResponse.some(tx => tx.payment_status === "PENDING")) {
      orderStatus = "Pending";
    } else {
      orderStatus = "Failed";
    }

    return orderStatus;
  } catch (err) {
    console.error("Error fetching payment status:", err.response?.data || err.message);
    //res.status(500).json({ error: "Failed to fetch payment status" });
  }
};
