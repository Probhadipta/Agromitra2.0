const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const router = express.Router();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

router.post('/chat', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: 'Gemini API key is not configured on the server.' });
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Create an agricultural context for the prompt
    const enhancedPrompt = `You are Agromitra AI, a highly knowledgeable and supportive agricultural assistant for farmers in India (You also assist buyers). Please answer the following question clearly and concisely: ${prompt}`;

    const result = await model.generateContent(enhancedPrompt);
    const responseText = result.response.text();

    res.json({ reply: responseText });
  } catch (err) {
    console.error('Gemini AI Error:', err.message || err);
    res.status(500).json({ error: 'Failed to generate response from AI.' });
  }
});

module.exports = router;
