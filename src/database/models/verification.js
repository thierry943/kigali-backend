import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Verification extends Model {}

Verification.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    providerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      enum: ["ID", "PHONE", "BUSINESS", "ADDRESS", "OTHER"],
      allowNull: false,
    },
    documentUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING,
      enum: ["PENDING", "UNDER_REVIEW", "VERIFIED", "REJECTED"],
      defaultValue: "PENDING",
      allowNull: false,
    },
    adminNote: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    reviewedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    reviewedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Verification",
    tableName: "Verifications",
    timestamps: true,
  },
);

export default Verification;
