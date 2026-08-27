import Payment from "../database/models/payment.js";
import Transaction from "../database/models/transaction.js";
import Booking from "../database/models/booking.js";
import ProviderProfile from "../database/models/providerProfile.js";
import Notification from "../database/models/notification.js";
import { Op } from "sequelize";

export const createPayment = async (req, res) => {
  try {
    const { bookingId, amount, method, transactionReference } = req.body;
    const customerId = req.user.id;

    const booking = await Booking.findByPk(bookingId);
    if (!booking || booking.customerId !== customerId) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const existing = await Payment.findOne({ where: { bookingId } });
    if (existing) return res.status(400).json({ message: "Payment already exists for this booking" });

    const payment = await Payment.create({
      bookingId,
      customerId,
      providerId: booking.providerId,
      amount,
      method,
      status: "PENDING",
      transactionReference,
    });

    res.status(201).json({ message: "Payment initiated", payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const payment = await Payment.findByPk(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    await payment.update({ status });
    if (status === "RELEASED" || status === "COMPLETED") {
      await payment.update({ paymentDate: new Date() });
    }

    if (status === "RELEASED") {
      const booking = await Booking.findByPk(payment.bookingId);
      if (booking && booking.status === "COMPLETED") {
        const platformFee = parseFloat((payment.amount * 0.1).toFixed(2));
        const providerAmount = parseFloat((payment.amount - platformFee).toFixed(2));

        await Transaction.create({
          bookingId: payment.bookingId,
          paymentId: payment.id,
          grossAmount: payment.amount,
          platformFee,
          providerAmount,
          status: "COMPLETED",
          completedAt: new Date(),
        });

        await Notification.create({
          userId: payment.providerId,
          message: `Payment of ${payment.amount} ${payment.currency} has been released to your account`,
          type: "payment",
        });
      }
    }

    res.status(200).json({ message: "Payment status updated", payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBookingPayment = async (req, res) => {
  try {
    const payment = await Payment.findOne({ where: { bookingId: req.params.bookingId } });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyPayments = async (req, res) => {
  try {
    const userId = req.user.id;
    const payments = await Payment.findAll({
      where: { [Op.or]: [{ customerId: userId }, { providerId: userId }] },
    });
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
