import express from 'express';
import { sendMessage, getChatHistory } from '../controller/chatbot.message.js';
import { getAIResponse } from '../utils/openai.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protected routes - require authentication
router.post("/message", authenticateToken, sendMessage);
router.get("/history", authenticateToken, getChatHistory);

// Public test route for OpenAI
router.post("/test-openai", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: "Text is required" });
    }
    const response = await getAIResponse(text);
    res.json({ aiResponse: response });
  } catch (error) {
    res.status(500).json({ message: "Error testing OpenAI", error: error.message });
  }
});

export default router;
