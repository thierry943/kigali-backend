// ============================================
// 🌱 ORDER SEED — Sample orders
// ============================================
// These orders reference existing user IDs and product IDs.
// In a real app, these IDs would come from actual user/product records.

import Order from "../models/order.js";

export const seedOrders = async () => {
  const orders = [
    {
      userId: "979151c6-1cc5-48a0-a811-6b73c336ec10",
      productId: "63749bc1-9954-48dc-9d53-eb0c044aa025",
      totalPrice: 59.99,
      status: "delivered",
    },
    {
      userId: "514a48cb-7f32-495d-817d-36661007ca63",
      productId: "ce349abb-2301-453b-9237-0e367e5948af",
      totalPrice: 89.99,
      status: "processing",
    },
    {
      userId: "979151c6-1cc5-48a0-a811-6b73c336ec10",
      productId: "ec7c6304-5c8a-4f5c-9a35-7ad2120b2896",
      totalPrice: 34.99,
      status: "pending",
    },
    {
      userId: "514a48cb-7f32-495d-817d-36661007ca63",
      productId: "ad291e69-72b1-4a2c-8478-b527a9d08000",
      totalPrice: 24.99,
      status: "cancelled",
    },
  ];
  await Order.bulkCreate(orders, { ignoreDuplicates: true });
};
