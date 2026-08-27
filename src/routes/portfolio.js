import express from "express";
import { createPortfolio, getMyPortfolio, getProviderPortfolio, deletePortfolio } from "../controllers/portfolio.js";
import { Protect } from "../middleware/auth.js";

const PortfolioRoutes = express.Router();

PortfolioRoutes.post("/api/portfolio", Protect, createPortfolio);
PortfolioRoutes.get("/api/portfolio/me", Protect, getMyPortfolio);
PortfolioRoutes.get("/api/providers/:providerId/portfolio", getProviderPortfolio);
PortfolioRoutes.delete("/api/portfolio/:id", Protect, deletePortfolio);

export default PortfolioRoutes;
