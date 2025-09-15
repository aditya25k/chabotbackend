import Message from '../models/message.model.js';
import { getAIResponse, getFallbackResponse } from '../utils/openai.js';

export const sendMessage = async (req, res) => {
  try {
    const { text } = req.body;
    const userId = req.user.id; // From JWT middleware

    if (!text?.trim()) {
      return res.status(400).json({ message: "Text is required" });
    }

    // Save user message
    const userMessage = new Message({
      userId,
      sender: 'user',
      text: text.trim()
    });
    await userMessage.save();

    // Try to get AI response first
    let botResponseText = await getAIResponse(text.trim());

    // If AI fails, use fallback
    if (!botResponseText) {
      botResponseText = getFallbackResponse(text.trim());
    }

    // Save bot message
    const botMessage = new Message({
      userId,
      sender: 'bot',
      text: botResponseText
    });
    await botMessage.save();

    res.status(200).json({
      userMessage: userMessage.text,
      botMessage: botMessage.text
    });
  } catch (error) {
    console.error("Error in message controller:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const messages = await Message.find({ userId }).sort({ timestamp: 1 });
    res.status(200).json({ messages });
  } catch (error) {
    console.error("Error fetching chat history:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



