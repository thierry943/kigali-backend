// ============================================
// 🗃️ USER TABLE MIGRATION
// ============================================
// "Migrations" are scripts that create or update database tables.
// This one ensures the Users table exists with the latest structure.

import sequelize from "../../config/db.js";
import User from "../models/user.js";

// Async function because database operations take time (they return Promises).
export const createUserTable = async () =>{
    // authenticate() checks that the database connection works
    await sequelize.authenticate();
    // sync() compares the model definition to the actual table and updates it.
    // alter: true  → modifies existing columns instead of dropping the table
    // logging: false → don't print raw SQL queries to the console
    await User.sync({alter: true, logging: false});
    console.log("users table created or updated successful");
};