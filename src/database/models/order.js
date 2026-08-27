// ============================================
// 📋 ORDER MODEL — Tracks customer purchases
// ============================================
// An order links a user to a product they bought, with price and status info.

import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Order extends Model {}

Order.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,    // References the User who placed the order
      allowNull: false,
    },
    productId: {
      type: DataTypes.UUID,    // References the Product that was ordered
      allowNull: false,
    },
    totalPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    // status: Where the order is in its lifecycle
    status: {
      type: DataTypes.STRING,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      defaultValue: "pending",        // New orders start as "pending"
      allowNull: false,
    },
    orderDate: {
      type: DataTypes.DATE,       // Date/time when order was placed
      allowNull: false,
      defaultValue: DataTypes.NOW, // Automatically set to current time
    },
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "Orders",
    timestamps: true,
  },
);

export default Order;
