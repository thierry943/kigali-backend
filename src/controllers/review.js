import Review from "../database/models/review.js";
import Booking from "../database/models/booking.js";
import ProviderProfile from "../database/models/providerProfile.js";

export const createReview = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;
    const customerId = req.user.id;

    const booking = await Booking.findByPk(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.customerId !== customerId) {
      return res.status(403).json({ message: "Not authorized" });
    }
    if (booking.status !== "COMPLETED") {
      return res.status(400).json({ message: "Cannot review a booking that is not completed" });
    }

    const existing = await Review.findOne({ where: { bookingId } });
    if (existing) {
      return res.status(400).json({ message: "Review already exists for this booking" });
    }

    const review = await Review.create({ bookingId, customerId, providerId: booking.providerId, rating, comment });

    const reviews = await Review.findAll({ where: { providerId: booking.providerId } });
    const totalReviews = reviews.length;
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews;

    const profile = await ProviderProfile.findByPk(booking.providerId);
    if (profile) {
      await profile.update({ rating: avgRating, totalReviews });
    }

    res.status(201).json({ message: "Review created", review });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProviderReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({ where: { providerId: req.params.providerId } });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
