import express from "express";
import { createPayment, updatePaymentStatus, getBookingPayment, getMyPayments } from "../controllers/payment.js";
import { Protect, AllowedRoles } from "../middleware/auth.js";

const PaymentRoutes = express.Router();

PaymentRoutes.post("/api/payments", Protect, createPayment);
PaymentRoutes.put("/api/payments/:id/status", Protect, AllowedRoles("admin"), updatePaymentStatus);
PaymentRoutes.get("/api/payments/booking/:bookingId", Protect, getBookingPayment);
PaymentRoutes.get("/api/payments/me", Protect, getMyPayments);

export default PaymentRoutes;
