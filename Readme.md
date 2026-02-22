
# MERN Course Payment Integration (eSewa Sandbox)

Backend-oriented payment integration project using:

- Node.js
- Express.js
- MongoDB + Mongoose
- eSewa Sandbox Payment Gateway

This project demonstrates secure payment flow for purchasing courses using eSewa with signature verification and proper payment state management.

---

# 🚀 Features

- Create course purchase payment
- Generate secure HMAC signature (SHA256, base64)
- Redirect-based eSewa payment flow
- Signature verification on success callback
- MongoDB payment tracking
- Payment status handling:
  - PENDING
  - PAID
  - FAILED
- Secure backend-only secret handling

---

# 🏗 Project Structure

```

src/
├── controllers/
│     payment.controller.js
├── models/
│     course.model.js
│     payment.model.js
├── routes/
│     payment.routes.js
├── middleware/
│     auth.js (if used)
├── app.js
└── server.js

```

---

# ⚙️ Environment Variables

Create a `.env` file in root:

```

PORT=5000

MONGO_URI=your_mongodb_connection_string

ESEWA_MERCHANT_ID=EPAYTEST
ESEWA_SECRET_KEY=8gBm/:&EnhH.1/q
ESEWA_PAYMENT_URL=https://rc-epay.esewa.com.np/api/epay/main/v2/form

ESEWA_SUCCESS_URL=http://localhost:5000/api/payment/success
ESEWA_FAILURE_URL=http://localhost:5000/api/payment/failure

```

---

# 📦 Installation

Clone the repository:

```

git clone <your-repo-url>
cd <project-folder>

```

Install dependencies:

```

npm install

```

Start development server:

```

npm run dev

```

Or if using normal start:

```

node server.js

```

Server runs at:

```

http://localhost:5000

```

---

# 🔄 Payment Flow

1. Authenticated user sends:
```

POST /api/payment/create

```

2. Backend:
- Validates course
- Creates Payment document (PENDING)
- Generates signature
- Returns eSewa form fields

3. Frontend auto-submits form to eSewa sandbox.

4. eSewa redirects to:
```

/api/payment/success

```
or
```

/api/payment/failure

```

5. Backend verifies signature.

6. If valid:
- Payment → PAID
- Redirect user to frontend success page.

---

# 🧪 eSewa Sandbox Testing Credentials

Use the following test credentials on the eSewa sandbox page:

```

eSewa ID: 9806800001
Password: Nepal@123
OTP: 123456

```

⚠️ These credentials are for sandbox testing only.
No real money is involved.

---

# 🔐 Security Implementation

- Secret key stored only in backend (.env)
- Signature created using:

  HMAC-SHA256
  Base64 encoding

- Signature verified before updating payment status
- Payment record matched using transaction_uuid
- No trust placed on frontend success

---

# 🧾 Payment Model

Fields:

- userId
- courseId
- transaction_uuid
- amount
- status (PENDING / PAID / FAILED)

This ensures proper transaction tracking and prevents global course purchase manipulation.

---

# 📌 Important Notes

- Never expose ESEWA_SECRET_KEY in frontend.
- Never mark payment successful without verifying signature.
- Always create payment record before redirecting.
- Always match transaction_uuid during verification.
- Sandbox URL must be used for development.
- Production requires official merchant registration with eSewa.

---

# 🛠 Future Improvements

- Add Enrollment model
- Prevent duplicate purchases
- Add webhook verification (if required)
- Add transaction logs
- Add admin payment dashboard
- Add refund logic

---

# 📖 Purpose of This Project

This project demonstrates:

- Real-world payment gateway integration
- Secure backend verification
- Proper transaction lifecycle handling
- Production-oriented payment architecture

---

# ✅ Status

✔ Payment creation working  
✔ Sandbox redirect working  
✔ Signature verification working  
✔ MongoDB payment tracking working  

---

End of documentation.
