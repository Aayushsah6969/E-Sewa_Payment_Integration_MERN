const express = require("express");
const { createPayment,verifyPayment,paymentFailure } = require("../controllers/payment.controller");


const router = express.Router();

router.post("/create",createPayment);
router.get("/success", verifyPayment);
router.get("/failure", paymentFailure);


module.exports = router;
