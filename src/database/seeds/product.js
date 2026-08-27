// ============================================
// 🌱 PRODUCT SEED — Sample products for the store
// ============================================

import Product from "../models/product.js";

export const seedProducts = async () => {
  const products = [
    {
      name: "Wireless Headphones",
      description: "Noise cancelling over-ear headphones",
      price: 59.99,
      images: ["headphones1.jpg", "headphones2.jpg"],  // JSON array of filenames
      stock: 50,
      status: "active",
    },
    {
      name: "Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard",
      price: 89.99,
      images: ["keyboard1.jpg"],
      stock: 30,
      status: "active",
    },
    {
      name: "USB-C Hub",
      description: "7-in-1 USB-C hub with HDMI and SD card reader",
      price: 34.99,
      images: ["hub1.jpg"],
      stock: 20,
      status: "active",
    },
    {
      name: "Laptop Stand",
      description: "Adjustable aluminum laptop stand",
      price: 24.99,
      images: ["stand1.jpg"],
      stock: 0,
      status: "inactive",  // Out of stock, so marked inactive
    },
  ];
  await Product.bulkCreate(products, { ignoreDuplicates: true });
};
