// ============================================
// 🗃️ NOTIFICATION TABLE MIGRATION
// ============================================
// Ensures the Notifications table exists in the database.

import sequelize from "../../config/db.js";
import Notification from "../models/notification.js";

export const createNotificationTable = async () => {
    await sequelize.authenticate();
    await Notification.sync({ alter: true, logging: false });
    console.log("Notification table created or updated successfully🔥🔥🔥🔥🔥🔥");
};