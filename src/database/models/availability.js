import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class Availability extends Model {}

Availability.init(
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
    dayOfWeek: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0=Sunday, 1=Monday, ... 6=Saturday. Null for one-off availability",
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    isOneOff: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    specificDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Availability",
    tableName: "Availabilities",
    timestamps: true,
  },
);

export default Availability;
