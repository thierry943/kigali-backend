import express from "express";
import { openDispute, getBookingDispute, resolveDispute } from "../controllers/dispute.js";
import { Protect, AllowedRoles } from "../middleware/auth.js";

const DisputeRoutes = express.Router();

DisputeRoutes.post("/api/disputes", Protect, openDispute);
DisputeRoutes.get("/api/disputes/booking/:bookingId", Protect, getBookingDispute);
DisputeRoutes.put("/api/disputes/:id", Protect, AllowedRoles("admin"), resolveDispute);

export default DisputeRoutes;
