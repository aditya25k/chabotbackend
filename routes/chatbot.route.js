import express from 'express';
import { sendMessage, getChatHistory } from '../controller/chatbot.message.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protected routes - require authentication
router.post("/message", authenticateToken, sendMessage);
router.get("/history", authenticateToken, getChatHistory);

export default router;
