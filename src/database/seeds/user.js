// ============================================
// 🌱 USER SEED — Populates the Users table with sample data
// ============================================
// "Seeds" are scripts that insert initial/example data into the database.
// Useful for development and testing so you don't start with empty tables.

import User from "../models/user.js";
import bcrypt from 'bcrypt';
// bcrypt is a library that securely hashes (scrambles) passwords.
// We never store plain-text passwords in the database.

export const seedUsers = async() =>{
    const hashPassword = await bcrypt.hash('Test123',8)

    const users = [
      {
        fullName: "Admin User",
        email: "admin@kigalimarket.rw",
        PhoneNumber: "+25078123123",
        password: hashPassword,
        role: "admin",
        status: "active",
      },
      {
        fullName: "Customer One",
        email: "customer@kigalimarket.rw",
        PhoneNumber: "+25078120123",
        password: hashPassword,
        role: "customer",
        status: "active",
      },
      {
        fullName: "Provider One",
        email: "provider@kigalimarket.rw",
        PhoneNumber: "+25078126123",
        password: hashPassword,
        role: "provider",
        status: "active",
      },
    ];

    await User.bulkCreate(users,{ignoreDuplicates:true});
}