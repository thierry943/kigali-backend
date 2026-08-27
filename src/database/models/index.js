import sequelize from "../../config/db.js";

import User from "./user.js";
import Category from "./category.js";
import Service from "./service.js";
import ProviderProfile from "./providerProfile.js";
import Portfolio from "./portfolio.js";
import Availability from "./availability.js";
import Booking from "./booking.js";
import Review from "./review.js";
import Verification from "./verification.js";
import Dispute from "./dispute.js";
import Conversation from "./conversation.js";
import Message from "./message.js";
import Transaction from "./transaction.js";
import Payment from "./payment.js";
import Notification from "./notification.js";
import Order from "./order.js";
import Product from "./product.js";

const db = {
    sequelize,
    User,
    Category,
    Service,
    ProviderProfile,
    Portfolio,
    Availability,
    Booking,
    Review,
    Verification,
    Dispute,
    Conversation,
    Message,
    Transaction,
    Payment,
    Notification,
    Order,
    Product,
};

// ============================================
// 🔗 ASSOCIATIONS
// ============================================

// User <-> ProviderProfile
User.hasOne(ProviderProfile, { foreignKey: "userId", as: "providerProfile" });
ProviderProfile.belongsTo(User, { foreignKey: "userId", as: "user" });

// User <-> Booking (as customer)
User.hasMany(Booking, { foreignKey: "customerId", as: "customerBookings" });
Booking.belongsTo(User, { foreignKey: "customerId", as: "customer" });

// ProviderProfile <-> Booking
ProviderProfile.hasMany(Booking, { foreignKey: "providerId", as: "bookings" });
Booking.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// Category <-> Service
Category.hasMany(Service, { foreignKey: "categoryId", as: "services" });
Service.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

// ProviderProfile <-> Service
ProviderProfile.hasMany(Service, { foreignKey: "providerId", as: "services" });
Service.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// ProviderProfile <-> Portfolio
ProviderProfile.hasMany(Portfolio, { foreignKey: "providerId", as: "portfolio" });
Portfolio.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// Service <-> Portfolio
Service.hasMany(Portfolio, { foreignKey: "serviceId", as: "portfolio" });
Portfolio.belongsTo(Service, { foreignKey: "serviceId", as: "service" });

// ProviderProfile <-> Availability
ProviderProfile.hasMany(Availability, { foreignKey: "providerId", as: "availability" });
Availability.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// ProviderProfile <-> Review
ProviderProfile.hasMany(Review, { foreignKey: "providerId", as: "reviews" });
Review.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// User <-> Review (as customer)
User.hasMany(Review, { foreignKey: "customerId", as: "reviews" });
Review.belongsTo(User, { foreignKey: "customerId", as: "customer" });

// Booking <-> Review
Booking.hasOne(Review, { foreignKey: "bookingId", as: "review" });
Review.belongsTo(Booking, { foreignKey: "bookingId", as: "booking" });

// ProviderProfile <-> Verification
ProviderProfile.hasMany(Verification, { foreignKey: "providerId", as: "verifications" });
Verification.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// Booking <-> Payment
Booking.hasOne(Payment, { foreignKey: "bookingId", as: "payment" });
Payment.belongsTo(Booking, { foreignKey: "bookingId", as: "booking" });

// User (customer) <-> Payment
User.hasMany(Payment, { foreignKey: "customerId", as: "payments" });
Payment.belongsTo(User, { foreignKey: "customerId", as: "customer" });

// User (provider) <-> Payment
User.hasMany(Payment, { foreignKey: "providerId", as: "receivedPayments" });
Payment.belongsTo(User, { foreignKey: "providerId", as: "provider" });

// Payment <-> Transaction
Payment.hasOne(Transaction, { foreignKey: "paymentId", as: "transaction" });
Transaction.belongsTo(Payment, { foreignKey: "paymentId", as: "payment" });

// Transaction <-> ProviderProfile
ProviderProfile.hasMany(Transaction, { foreignKey: "providerId", as: "transactions" });
Transaction.belongsTo(ProviderProfile, { foreignKey: "providerId", as: "provider" });

// Booking <-> Dispute
Booking.hasOne(Dispute, { foreignKey: "bookingId", as: "dispute" });
Dispute.belongsTo(Booking, { foreignKey: "bookingId", as: "booking" });

// Booking <-> Conversation
Booking.hasOne(Conversation, { foreignKey: "bookingId", as: "conversation" });
Conversation.belongsTo(Booking, { foreignKey: "bookingId", as: "booking" });

// Conversation <-> Message
Conversation.hasMany(Message, { foreignKey: "conversationId", as: "messages" });
Message.belongsTo(Conversation, { foreignKey: "conversationId", as: "conversation" });

// Conversation <-> User (customer)
User.hasMany(Conversation, { foreignKey: "customerId", as: "customerConversations" });
Conversation.belongsTo(User, { foreignKey: "customerId", as: "customer" });

// Conversation <-> User (provider)
User.hasMany(Conversation, { foreignKey: "providerId", as: "providerConversations" });
Conversation.belongsTo(User, { foreignKey: "providerId", as: "provider" });

// Message <-> User (sender)
User.hasMany(Message, { foreignKey: "senderId", as: "messages" });
Message.belongsTo(User, { foreignKey: "senderId", as: "sender" });

// Booking <-> Transaction
Booking.hasOne(Transaction, { foreignKey: "bookingId", as: "transaction" });
Transaction.belongsTo(Booking, { foreignKey: "bookingId", as: "booking" });

// User <-> Notification
User.hasMany(Notification, { foreignKey: "userId", as: "notifications" });
Notification.belongsTo(User, { foreignKey: "userId", as: "user" });

export default db;
