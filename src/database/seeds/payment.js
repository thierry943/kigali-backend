// ============================================
// 🌱 PAYMENT SEED — Sample payment records
// ============================================
// Each payment references a user, product, and order to show the transaction trail.

import Payment from "../models/payment.js";

export const seedPayments = async () => {
  const payments = [
    {
      userId: "979151c6-1cc5-48a0-a811-6b73c336ec10",
      productId: "63749bc1-9954-48dc-9d53-eb0c044aa025",
      orderId: "569b299f-acdb-4d9a-8181-4555f0c828d4",
      amount: 59.99,
      method: "card",
      status: "completed",
      paymentDate: new Date(),   // Current date/time
    },
    {
      userId: "514a48cb-7f32-495d-817d-36661007ca63",
      productId: "ce349abb-2301-453b-9237-0e367e5948af",
      orderId: "b9dd18ff-fac6-4aac-bca7-5fa89cad6e94",
      amount: 89.99,
      method: "mobile_money",
      status: "pending",
      paymentDate: null,          // Not yet paid
    },
    {
      userId: "979151c6-1cc5-48a0-a811-6b73c336ec10",
      productId: "ec7c6304-5c8a-4f5c-9a35-7ad2120b2896",
      orderId: "d0cd0ba3-87e1-47df-9125-dffd764ec701",
      amount: 34.99,
      method: "cash",
      status: "completed",
      paymentDate: new Date(),
    },
    {
      userId: "514a48cb-7f32-495d-817d-36661007ca63",
      productId: "ad291e69-72b1-4a2c-8478-b527a9d08000",
      orderId: "d5a78eb9-2ce3-4ad1-8fb3-4c61063ba12e",
      amount: 24.99,
      method: "bank_transfer",
      status: "failed",
      paymentDate: null,
    },
  ];
  await Payment.bulkCreate(payments, { ignoreDuplicates: true });
};
