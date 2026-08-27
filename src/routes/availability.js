import express from "express";
import { setAvailability, getMyAvailability, deleteAvailability } from "../controllers/availability.js";
import { Protect } from "../middleware/auth.js";

const AvailabilityRoutes = express.Router();

AvailabilityRoutes.post("/api/availability", Protect, setAvailability);
AvailabilityRoutes.get("/api/availability/me", Protect, getMyAvailability);
AvailabilityRoutes.delete("/api/availability/:id", Protect, deleteAvailability);

export default AvailabilityRoutes;
