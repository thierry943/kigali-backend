import express from "express";
import {
  createBooking,
  getMyBookings,
  getBookingById,
  acceptBooking,
  rejectBooking,
  updateBookingStatus,
  cancelBooking,
  getProviderJobs,
} from "../controllers/booking.js";
import { Protect } from "../middleware/auth.js";

const BookingRoutes = express.Router();

BookingRoutes.post("/api/bookings", Protect, createBooking);
BookingRoutes.get("/api/bookings", Protect, getMyBookings);
BookingRoutes.get("/api/bookings/:id", Protect, getBookingById);
BookingRoutes.put("/api/bookings/:id/accept", Protect, acceptBooking);
BookingRoutes.put("/api/bookings/:id/reject", Protect, rejectBooking);
BookingRoutes.put("/api/bookings/:id/status", Protect, updateBookingStatus);
BookingRoutes.put("/api/bookings/:id/cancel", Protect, cancelBooking);
BookingRoutes.get("/api/providers/bookings", Protect, getProviderJobs);

export default BookingRoutes;
