import express from "express";
import { getAllServices, getServiceById, createService, updateService, deleteService } from "../controllers/service.js";
import { Protect, AllowedRoles } from "../middleware/auth.js";

const ServiceRoutes = express.Router();

ServiceRoutes.get("/api/services", getAllServices);
ServiceRoutes.get("/api/services/:id", getServiceById);
ServiceRoutes.post("/api/services", Protect, AllowedRoles("provider", "admin"), createService);
ServiceRoutes.put("/api/services/:id", Protect, AllowedRoles("provider", "admin"), updateService);
ServiceRoutes.delete("/api/services/:id", Protect, AllowedRoles("provider", "admin"), deleteService);

export default ServiceRoutes;
