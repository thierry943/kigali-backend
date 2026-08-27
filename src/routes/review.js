import express from "express";
import { createReview, getProviderReviews } from "../controllers/review.js";
import { Protect } from "../middleware/auth.js";

const ReviewRoutes = express.Router();

ReviewRoutes.post("/api/reviews", Protect, createReview);
ReviewRoutes.get("/api/providers/:providerId/reviews", getProviderReviews);

export default ReviewRoutes;
