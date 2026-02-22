const crypto = require("crypto");
const Course = require("../models/course.model");
const Payment = require("../models/payment.model");

exports.createPayment = async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const transaction_uuid = `TXN-${Date.now()}`;

    // Create payment record
    await Payment.create({
      courseId,
      transaction_uuid,
      amount: course.price,
      status: "PENDING",
    });

    const data = {
      amount: course.price,
      tax_amount: 0,
      total_amount: course.price,
      transaction_uuid,
      product_code: process.env.ESEWA_MERCHANT_ID,
      product_service_charge: 0,
      product_delivery_charge: 0,
      success_url: process.env.ESEWA_SUCCESS_URL,
      failure_url: process.env.ESEWA_FAILURE_URL,
      signed_field_names:
        "total_amount,transaction_uuid,product_code",
    };

    const signatureString =
      `total_amount=${data.total_amount},transaction_uuid=${data.transaction_uuid},product_code=${data.product_code}`;

    const signature = crypto
      .createHmac("sha256", process.env.ESEWA_SECRET_KEY)
      .update(signatureString)
      .digest("base64");

    res.json({
      ...data,
      signature,
      payment_url: process.env.ESEWA_PAYMENT_URL,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { data } = req.query;

    const decoded = JSON.parse(
      Buffer.from(data, "base64").toString("utf-8")
    );

    const { transaction_uuid, status, signed_field_names, signature } = decoded;

    // Build signature string dynamically from signed_field_names (as eSewa sends it)
    const signatureString = signed_field_names
      .split(",")
      .map((field) => `${field}=${decoded[field]}`)
      .join(",");

    const expectedSignature = crypto
      .createHmac("sha256", process.env.ESEWA_SECRET_KEY)
      .update(signatureString)
      .digest("base64");

    if (expectedSignature !== signature) {
      return res.status(400).send("Invalid signature");
    }

    if (status !== "COMPLETE") {
      return res.redirect("http://localhost:5173/payment-failed");
    }

    const payment = await Payment.findOne({ transaction_uuid });

    if (!payment) {
      return res.status(404).send("Payment record not found");
    }

    payment.status = "PAID";
    await payment.save();

    // Mark the course as purchased
    await Course.findByIdAndUpdate(payment.courseId, { purchased: 1 });

    return res.redirect("http://localhost:5173/payment-success");

  } catch (error) {
    res.status(500).send("Verification failed");
  }
};

exports.paymentFailure = async (req, res) => {
  const { transaction_uuid } = req.query;

  if (transaction_uuid) {
    await Payment.findOneAndUpdate(
      { transaction_uuid },
      { status: "FAILED" }
    );
  }

  res.redirect("http://localhost:5173/payment-failed");
};