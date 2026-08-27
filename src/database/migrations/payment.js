// ============================================
// 🗃️ PAYMENT TABLE MIGRATION
// ============================================
// Ensures the Payments table exists in the database.

import sequelize from "../../config/db.js";
import Payment from "../models/payment.js";

export const createPaymentTable = async () => {
    await sequelize.authenticate();
    await Payment.sync({ alter: true, logging: false });
    console.log("Payment table created or updated successfully🔥🔥🔥🔥🔥🔥");
};