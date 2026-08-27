import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Dispute extends Model {}

Dispute.init(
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
    openedBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    reason: {
      type: DataTypes.STRING,
      enum: ["POOR_QUALITY", "NO_SHOW", "WRONG_PRICE", "PAYMENT_ISSUE", "SAFETY", "OTHER"],
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    evidence: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: "Array of image URLs or document URLs",
    },
    status: {
      type: DataTypes.STRING,
      enum: ["OPEN", "UNDER_REVIEW", "RESOLVED", "CLOSED"],
      defaultValue: "OPEN",
      allowNull: false,
    },
    adminResolution: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    resolvedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    resolvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Dispute",
    tableName: "Disputes",
    timestamps: true,
  },
);

export default Dispute;
