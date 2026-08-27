import express from "express";
import { submitVerification, getMyVerifications, reviewVerification } from "../controllers/verification.js";
import { Protect, AllowedRoles } from "../middleware/auth.js";

const VerificationRoutes = express.Router();

VerificationRoutes.post("/api/verifications", Protect, submitVerification);
VerificationRoutes.get("/api/verifications/me", Protect, getMyVerifications);
VerificationRoutes.put("/api/verifications/:id", Protect, AllowedRoles("admin"), reviewVerification);

export default VerificationRoutes;
