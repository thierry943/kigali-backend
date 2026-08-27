import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Payment extends Model {}

Payment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    bookingId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    providerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    amount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: "RWF",
      allowNull: false,
    },
    method: {
      type: DataTypes.STRING,
      enum: ["cash", "card", "mtn_mobile_money", "airtel_money", "bank_transfer"],
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      enum: ["PENDING", "AUTHORIZED", "HELD", "RELEASED", "REFUNDED", "FAILED"],
      defaultValue: "PENDING",
      allowNull: false,
    },
    transactionReference: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    paymentDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Payment",
    tableName: "Payments",
    timestamps: true,
  },
);

export default Payment;
