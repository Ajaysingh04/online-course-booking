import Razorpay from "razorpay";

const razorpay = new Razorpay({

  key_id: "rzp_test_SJ981P0F7ORVYW",
  key_secret: "YLbKoa2jIQPjMIhq6E3roc66",

});

export const createOrder = async (req, res) => {
  try {
    const options = {
      amount: req.body.amount * 100, // rupees → paise
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};