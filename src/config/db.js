// ============================================
// 🔗 DATABASE CONNECTION CONFIGURATION
// ============================================
// This file sets up the connection between our app and a MySQL database
// using Sequelize — an Object-Relational Mapping (ORM) library.

// Sequelize lets us interact with the database using JavaScript objects
// instead of writing raw SQL queries.

import { Sequelize } from "sequelize";
// Sequelize is a class. We import it to create a new database connection instance.

import dotenv from "dotenv";
dotenv.config();
// dotenv reads our .env file and loads variables into process.env,
// so we can access sensitive data like DB credentials without hardcoding them.

// ============================================
// 🏗️ CREATING THE SEQUELIZE INSTANCE
// ============================================
// new Sequelize(dbName, dbUser, dbPassword, { options })
// This creates a connection pool to our MySQL database.
//
// If DATABASE_URL is provided (e.g. by a hosted database on Render), we use it
// directly. Otherwise we fall back to the individual DB_* environment variables.

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: "mysql",
      dialectOptions: { connectTimeout: 3000 },
      pool: { max: 2, min: 0, acquire: 3000, idle: 10000 },
    })
  : new Sequelize(
      process.env.DB_NAME,      // Name of the database
      process.env.DB_USER,      // Database username
      process.env.DB_PASSWORD,  // Database password
      {
        host: process.env.DB_HOST,       // Database server address (e.g., localhost)
        port: process.env.DB_PORT,       // MySQL port (usually 3306)
        dialect: 'mysql',                // The type of database we're using
        dialectOptions: {
            connectTimeout: 3000          // How long to wait (ms) before timing out
        },
        pool: {
            max: 2,       // Maximum number of connections in the pool
            min: 0,       // Minimum number of connections
            acquire: 3000,// Max time (ms) to wait for a connection
            idle: 10000   // How long (ms) a connection can stay idle before release
        }
      }
    )

// Export so other files can import the same connection instance.
export default sequelize