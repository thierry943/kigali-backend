// ============================================
// 📦 IMPORTING EXTERNAL PACKAGES & LOCAL FILES
// ============================================
// "import" is ES Module syntax for bringing in code from other files or packages.
// Unlike "require()" (CommonJS), "import" is the modern JavaScript standard.

import express from "express";
// express: A popular Node.js web framework for building APIs and web servers.

import sequelize from "./src/config/db.js";
// sequelize: The database connection instance (MySQL) we configure in src/config/db.js.

import "dotenv/config";
// dotenv: Loads environment variables from a .env file into process.env.
// This lets us store secrets like DB passwords and JWT keys in a .env file.

import { error } from "console";
// (Note: 'error' is imported but not used in this file — could be removed.)

import UserRoutes from "./src/routes/user.js";
import AuthRoutes from "./src/routes/auth.js";
import CategoryRoutes from "./src/routes/category.js";
import ServiceRoutes from "./src/routes/service.js";
import ProviderRoutes from "./src/routes/provider.js";
import PortfolioRoutes from "./src/routes/portfolio.js";
import AvailabilityRoutes from "./src/routes/availability.js";
import BookingRoutes from "./src/routes/booking.js";
import ReviewRoutes from "./src/routes/review.js";
import VerificationRoutes from "./src/routes/verification.js";
import DisputeRoutes from "./src/routes/dispute.js";
import MessageRoutes from "./src/routes/message.js";
import PaymentRoutes from "./src/routes/payment.js";
import SearchRoutes from "./src/routes/search.js";
// These are our route files. They define the URL endpoints for user and auth features.

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./src/docs/swagger.js";
// swagger-ui-express: Serves a Swagger UI page where developers can test API endpoints.
// swaggerSpec: The API documentation specification (OpenAPI format).
import cors from "cors";



// ============================================
// 🚀 CREATING THE EXPRESS APPLICATION
// ============================================
// app is our main server object. We'll configure it with middleware and routes.
const app = express();

// ============================================
// 🧩 MIDDLEWARE — Functions that run on every request
// ============================================

// express.json() parses incoming JSON request bodies so we can use req.body.
app.use(express.json());

// Serve Swagger API documentation at the /docs URL.
// swaggerUi.serve serves the static assets, swaggerUi.setup renders the UI.
app.use("/docs",
  swaggerUi.serve, swaggerUi.setup(swaggerSpec)
);

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "https://frontend-kigali.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Register our route modules so Express knows which functions to call for each URL.
app.use(UserRoutes);
app.use(AuthRoutes);
app.use(CategoryRoutes);
app.use(ServiceRoutes);
app.use(ProviderRoutes);
app.use(PortfolioRoutes);
app.use(AvailabilityRoutes);
app.use(BookingRoutes);
app.use(ReviewRoutes);
app.use(VerificationRoutes);
app.use(DisputeRoutes);
app.use(MessageRoutes);
app.use(PaymentRoutes);
app.use(SearchRoutes);

// ============================================
// ⚙️ SERVER CONFIGURATION
// ============================================
// Use the PORT from environment variables, or default to 5000 if not set.
// process.env contains all environment variables (from .env file or system).
// Render injects PORT and expects the server to bind to 0.0.0.0 on that port.
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "0.0.0.0";

// ============================================
// 🔌 SERVER STARTUP
// ============================================
// Start listening FIRST so the service always binds a port (Render health check
// requires an open port). The DB connection is attempted afterwards and runs
// asynchronously — a DB failure must NOT prevent the server from binding a port.
app.listen(PORT, HOST, () => {
  console.log(`Your Server is running on port ${PORT} 🙏🙏🙏🙏`);
});

// ============================================
// 🗄️ DATABASE CONNECTION (non-blocking)
// ============================================
// authenticate() checks if our DB credentials are correct.
// sync() ensures all database tables exist (creates them if needed).
// If the DB is unreachable we log the error but keep the server running so the
// deploy doesn't fail with "no open ports detected".
sequelize
  .authenticate()
  .then(() => {
    console.log("Your Database connected successfully 🙏🙏🙏");
    return sequelize.sync();
  })
  .then(() => console.log("Database synced successfully 🙏"))
  .catch((error) =>
    console.error(
      "unable to connect to the database (server still running):",
      error?.original?.code || error?.message || error
    )
  );

// Export the app so it can be imported elsewhere (e.g., for testing).
export default app