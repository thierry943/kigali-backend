// ============================================
// 🔄 DATABASE SYNC SCRIPT — Run from terminal
// ============================================
// This script syncs all marketplace models to the database
// and inserts sample data for testing all dashboards.

import sequelize from "../config/db.js";
import "../database/index.js";
import bcrypt from "bcrypt";

const hashPassword = async (password) => bcrypt.hash(password, 10);

const seedAll = async () => {
  try {
    console.log("Starting database sync and seed...");
    await sequelize.authenticate();
    console.log("Database connection established");

    await sequelize.sync({ alter: true, logging: false });
    console.log("All tables synced");

    const { User, Category, ProviderProfile, Service, Availability, Portfolio } = sequelize.models;

    const admin = await User.create({
      fullName: "Admin User",
      email: "admin@kigalimarket.rw",
      password: await hashPassword("admin123"),
      role: "admin",
      phoneVerified: true,
    });

    const customer = await User.create({
      fullName: "Test Customer",
      email: "customer@kigalimarket.rw",
      password: await hashPassword("customer123"),
      role: "customer",
      phoneVerified: true,
      latitude: -1.9441,
      longitude: 30.0619,
    });

    const providerUser = await User.create({
      fullName: "Test Provider",
      email: "provider@kigalimarket.rw",
      password: await hashPassword("provider123"),
      role: "provider",
      phoneVerified: true,
      latitude: -1.9532,
      longitude: 30.0605,
    });

    const providerProfile = await ProviderProfile.create({
      userId: providerUser.id,
      businessName: "Test Provider Business",
      description: "Test provider for dashboard access",
      experience: "2 years",
      verificationStatus: "VERIFIED",
      rating: 4.5,
      totalReviews: 10,
      completedJobs: 20,
      responseRate: 90,
      responseTime: 20,
      isAvailable: true,
      availableUntil: new Date(Date.now() + 86400000 * 7),
      latitude: -1.9532,
      longitude: 30.0605,
      serviceRadius: 10,
      isActive: true,
    });

    const category = await Category.create({
      name: "General Services",
      description: "General service category",
      isActive: true,
    });

    await Service.create({
      providerId: providerProfile.id,
      categoryId: category.id,
      name: "General Service",
      description: "A general test service",
      minPrice: 5000,
      maxPrice: 20000,
      pricingType: "FIXED",
      estimatedDuration: 60,
      isActive: true,
    });

    console.log("============================================");
    console.log("Database seeded successfully!");
    console.log("============================================");
    console.log("DASHBOARD ACCESS CREDENTIALS:");
    console.log("-------------------------------------------");
    console.log("ADMIN DASHBOARD:");
    console.log("  Email: admin@kigalimarket.rw");
    console.log("  Password: admin123");
    console.log("  Role: admin");
    console.log("");
    console.log("CUSTOMER DASHBOARD:");
    console.log("  Email: customer@kigalimarket.rw");
    console.log("  Password: customer123");
    console.log("  Role: customer");
    console.log("");
    console.log("PROVIDER DASHBOARD:");
    console.log("  Email: provider@kigalimarket.rw");
    console.log("  Password: provider123");
    console.log("  Role: provider");
    console.log("============================================");

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error("Database sync/seed failed:", error);
    process.exit(1);
  }
};

seedAll();
