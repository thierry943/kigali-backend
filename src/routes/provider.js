import express from "express";
import {
  registerAsProvider,
  getMyProviderProfile,
  updateProviderProfile,
  getProviderById,
  toggleAvailability,
  getAllProviders,
} from "../controllers/provider.js";
import { Protect } from "../middleware/auth.js";

const ProviderRoutes = express.Router();

ProviderRoutes.post("/api/providers/register", Protect, registerAsProvider);
ProviderRoutes.get("/api/providers/me", Protect, getMyProviderProfile);
ProviderRoutes.put("/api/providers/me", Protect, updateProviderProfile);
ProviderRoutes.put("/api/providers/me/availability", Protect, toggleAvailability);
ProviderRoutes.get("/api/providers/:id", getProviderById);
ProviderRoutes.get("/api/providers", getAllProviders);

export default ProviderRoutes;
