import Conversation from "../database/models/conversation.js";
import Message from "../database/models/message.js";

export const getOrCreateConversation = async (req, res) => {
  try {
    const { bookingId } = req.body;
    const booking = await require("../database/models/booking.js").default.findByPk(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const customerId = booking.customerId;
    const providerProfile = await require("../database/models/providerProfile.js").default.findByPk(booking.providerId);
    const providerId = providerProfile.userId;

    if (req.user.id !== customerId && req.user.id !== providerId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    let conversation = await Conversation.findOne({ where: { bookingId } });
    if (!conversation) {
      conversation = await Conversation.create({ bookingId, customerId, providerId });
    }

    res.status(200).json(conversation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { conversationId, message, attachment } = req.body;
    const msg = await Message.create({ conversationId, senderId: req.user.id, message, attachment });
    res.status(201).json(msg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const messages = await Message.findAll({
      where: { conversationId: req.params.conversationId },
      order: [["createdAt", "ASC"]],
    });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
