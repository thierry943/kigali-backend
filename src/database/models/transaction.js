import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Transaction extends Model {}

Transaction.init(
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
    paymentId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    providerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    grossAmount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    platformFee: {
      type: DataTypes.FLOAT,
      allowNull: false,
      comment: "Platform commission (e.g., 10%)",
    },
    providerAmount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: "RWF",
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      enum: ["PENDING", "COMPLETED", "FAILED"],
      defaultValue: "PENDING",
      allowNull: false,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Transaction",
    tableName: "Transactions",
    timestamps: true,
  },
);

export default Transaction;
