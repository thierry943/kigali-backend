// ============================================
// 🗃️ PRODUCT TABLE MIGRATION
// ============================================
// Ensures the Products table exists in the database with the correct columns.

import sequelize from "../../config/db.js";
import Product from "../models/product.js";

export const createProductTable = async () => {
  await sequelize.authenticate();
  await Product.sync({ alter: true, logging: false });
  console.log("Products table created or updated successfully🔥🔥🔥🔥🔥🔥");
};
