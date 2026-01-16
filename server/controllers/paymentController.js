const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const Course = require("../schema/trainingSchema");
const Payment = require("../schema/Payment");

// ================================
// CREATE ORDER (SECURE)
// ================================
exports.createOrder = async (req, res) => {
  try {
    const { courseId, userId } = req.body;

    // 🔐 Fetch real price from DB
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const options = {
      amount: course.price * 100,
      currency: "INR",
      receipt: `course_${courseId}_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      order,
      keyId: process.env.RAZORPAY_KEY_ID, // safer
    });
  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================================
// VERIFY PAYMENT
// ================================
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      courseId,
      userId,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // ✅ Save payment
    await Payment.create({
      userId,
      courseId,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      status: "SUCCESS",
    });

    // 🔓 Unlock course logic comes here

    res.status(200).json({
      success: true,
      message: "Payment verified & course unlocked",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
