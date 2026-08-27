import express from "express";
import { getOrCreateConversation, sendMessage, getMessages } from "../controllers/message.js";
import { Protect } from "../middleware/auth.js";

const MessageRoutes = express.Router();

MessageRoutes.post("/api/conversations", Protect, getOrCreateConversation);
MessageRoutes.post("/api/conversations/messages", Protect, sendMessage);
MessageRoutes.get("/api/conversations/:conversationId/messages", Protect, getMessages);

export default MessageRoutes;
