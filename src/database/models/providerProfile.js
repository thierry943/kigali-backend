import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class ProviderProfile extends Model {}

ProviderProfile.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
    },
    businessName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    profilePhoto: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    experience: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    verificationStatus: {
      type: DataTypes.STRING,
      enum: ["PENDING", "UNDER_REVIEW", "VERIFIED", "REJECTED", "SUSPENDED"],
      defaultValue: "PENDING",
      allowNull: false,
    },
    rating: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      allowNull: false,
    },
    totalReviews: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      allowNull: false,
    },
    completedJobs: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      allowNull: false,
    },
    responseRate: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      allowNull: false,
    },
    responseTime: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "Average response time in minutes",
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    availableUntil: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    latitude: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    longitude: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    serviceRadius: {
      type: DataTypes.FLOAT,
      defaultValue: 5,
      allowNull: false,
      comment: "Service radius in kilometers",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ProviderProfile",
    tableName: "ProviderProfiles",
    timestamps: true,
  },
);

export default ProviderProfile;
