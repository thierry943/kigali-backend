// ============================================
// 🗃️ ORDER TABLE MIGRATION
// ============================================
// Ensures the Orders table exists in the database.

import sequelize from "../../config/db.js";
import Order from "../models/order.js";

export const createOrderTable = async () => {
    await sequelize.authenticate();
    await Order.sync({ alter: true, logging: false });
    console.log("Orders table created or updated successfully🔥🔥🔥🔥🔥🔥");
};