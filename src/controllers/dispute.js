import Dispute from "../database/models/dispute.js";

export const openDispute = async (req, res) => {
  try {
    const { bookingId, reason, description, evidence } = req.body;
    const openedBy = req.user.id;

    const booking = await require("../database/models/booking.js").default.findByPk(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.customerId !== openedBy && booking.providerId !== openedBy) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const dispute = await Dispute.create({ bookingId, openedBy, reason, description, evidence });
    await require("../database/models/booking.js").default.update({ status: "DISPUTED" }, { where: { id: bookingId } });

    res.status(201).json({ message: "Dispute opened", dispute });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBookingDispute = async (req, res) => {
  try {
    const dispute = await Dispute.findOne({ where: { bookingId: req.params.bookingId } });
    if (!dispute) return res.status(404).json({ message: "Dispute not found" });
    res.status(200).json(dispute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const resolveDispute = async (req, res) => {
  try {
    const { adminResolution } = req.body;
    const dispute = await Dispute.findByPk(req.params.id);
    if (!dispute) return res.status(404).json({ message: "Dispute not found" });

    await dispute.update({
      status: "RESOLVED",
      adminResolution,
      resolvedBy: req.user.id,
      resolvedAt: new Date(),
    });

    res.status(200).json({ message: "Dispute resolved", dispute });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
