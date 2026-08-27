import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Service extends Model {}

Service.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    providerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    minPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    maxPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    pricingType: {
      type: DataTypes.STRING,
      enum: ["FIXED", "HOURLY", "ESTIMATE", "NEGOTIABLE"],
      defaultValue: "NEGOTIABLE",
      allowNull: false,
    },
    estimatedDuration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "Duration in minutes",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Service",
    tableName: "Services",
    timestamps: true,
  },
);

export default Service;
