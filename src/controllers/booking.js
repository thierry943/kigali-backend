import Booking from "../database/models/booking.js";
import Service from "../database/models/service.js";
import ProviderProfile from "../database/models/providerProfile.js";
import Notification from "../database/models/notification.js";
import { Op } from "sequelize";

const generateBookingId = () => "BK-" + Date.now().toString(36).toUpperCase();

export const createBooking = async (req, res) => {
  try {
    const customerId = req.user.id;
    const { providerId, serviceId, description, location, latitude, longitude, preferredDate, preferredTime } = req.body;

    const service = await Service.findByPk(serviceId);
    if (!service) return res.status(404).json({ message: "Service not found" });

    const provider = await ProviderProfile.findByPk(providerId);
    if (!provider || !provider.isAvailable) {
      return res.status(400).json({ message: "Provider is not available" });
    }

    const bookingId = generateBookingId();
    const statusHistory = [{ status: "REQUESTED", timestamp: new Date(), changedBy: customerId }];

    const booking = await Booking.create({
      bookingId,
      customerId,
      providerId,
      serviceId,
      description,
      location,
      latitude,
      longitude,
      preferredDate,
      preferredTime,
      estimatedPrice: service.maxPrice,
      status: "REQUESTED",
      statusHistory,
    });

    await Notification.create({
      userId: provider.userId,
      message: `New booking request: ${service.name}`,
      type: "booking_request",
    });

    res.status(201).json({ message: "Booking created", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await require("../database/models/user.js").default.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    let bookings;
    if (user.role === "customer") {
      bookings = await Booking.findAll({ where: { customerId: userId } });
    } else if (user.role === "provider") {
      const profile = await ProviderProfile.findOne({ where: { userId } });
      if (!profile) return res.status(404).json({ message: "Provider profile not found" });
      bookings = await Booking.findAll({ where: { providerId: profile.id } });
    } else {
      bookings = await Booking.findAll();
    }

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const acceptBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.status !== "REQUESTED") {
      return res.status(400).json({ message: "Booking cannot be accepted in its current state" });
    }

    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    if (!profile || booking.providerId !== profile.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const history = booking.statusHistory || [];
    history.push({ status: "ACCEPTED", timestamp: new Date(), changedBy: req.user.id });

    await booking.update({ status: "ACCEPTED", statusHistory: history });
    await Notification.create({
      userId: booking.customerId,
      message: "Your booking has been accepted by the provider",
      type: "booking_accepted",
    });

    res.status(200).json({ message: "Booking accepted", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const rejectBooking = async (req, res) => {
  try {
    const { rejectedReason } = req.body;
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.status !== "REQUESTED") {
      return res.status(400).json({ message: "Booking cannot be rejected in its current state" });
    }

    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    if (!profile || booking.providerId !== profile.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const history = booking.statusHistory || [];
    history.push({ status: "REJECTED", timestamp: new Date(), changedBy: req.user.id });

    await booking.update({ status: "REJECTED", rejectedReason, statusHistory: history });
    res.status(200).json({ message: "Booking rejected", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedTransitions = {
      ACCEPTED: ["ARRIVING", "IN_PROGRESS"],
      ARRIVING: ["IN_PROGRESS"],
      IN_PROGRESS: ["COMPLETED"],
    };

    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const current = booking.status;
    const allowed = allowedTransitions[current] || [];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `Cannot transition from ${current} to ${status}` });
    }

    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    const isProvider = profile && booking.providerId === profile.id;
    const isCustomer = booking.customerId === req.user.id;

    if (!isProvider && !isCustomer && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const history = booking.statusHistory || [];
    history.push({ status, timestamp: new Date(), changedBy: req.user.id });

    await booking.update({ status, statusHistory: history });

    if (status === "COMPLETED") {
      await Notification.create({
        userId: booking.customerId,
        message: "Your booking has been completed. Please leave a review.",
        type: "booking_status_update",
      });
    }

    res.status(200).json({ message: "Booking status updated", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { cancellationReason } = req.body;
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (!["REQUESTED", "ACCEPTED"].includes(booking.status)) {
      return res.status(400).json({ message: "Booking cannot be cancelled in its current state" });
    }

    const isCustomer = booking.customerId === req.user.id;
    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    const isProvider = profile && booking.providerId === profile.id;

    if (!isCustomer && !isProvider && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const cancelledBy = isCustomer ? "customer" : "provider";
    const history = booking.statusHistory || [];
    history.push({ status: "CANCELLED", timestamp: new Date(), changedBy: req.user.id });

    await booking.update({ status: "CANCELLED", cancelledBy, cancellationReason, statusHistory: history });
    res.status(200).json({ message: "Booking cancelled", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProviderJobs = async (req, res) => {
  try {
    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const jobs = await Booking.findAll({ where: { providerId: profile.id } });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
