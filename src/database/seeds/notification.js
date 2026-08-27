// ============================================
// 🌱 NOTIFICATION SEED — Sample notifications
// ============================================
// Seed data for testing the notification system.

import Notification from "../models/notification.js";

export const seedNotifications = async () => {
  const notifications = [
    {
      userId: "979151c6-1cc5-48a0-a811-6b73c336ec10",
      message: "Your order has been delivered successfully.",
      type: "order",       // Notification about an order event
      isRead: true,        // User has seen this notification
    },
    {
      userId: "514a48cb-7f32-495d-817d-36661007ca63",
      message: "Your payment is being processed.",
      type: "payment",
      isRead: false,       // Unread notification
    },
    {
      userId: "979151c6-1cc5-48a0-a811-6b73c336ec10",
      message: "New promotion available! Get 20% off on all products.",
      type: "promotion",
      isRead: false,
    },
    {
      userId: "514a48cb-7f32-495d-817d-36661007ca63",
      message: "Your account has been updated.",
      type: "system",
      isRead: false,
    },
  ];
  await Notification.bulkCreate(notifications, { ignoreDuplicates: true });
};
