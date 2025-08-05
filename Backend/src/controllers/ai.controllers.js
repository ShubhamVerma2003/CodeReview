const aiService = require('../services/ai.service');

const aiController = async (req, res) => {
  const code = req.body.code;
  if (!code) {
    return res.status(400).json({ error: 'Prompt is required' });
  }
  try {
    const response = await aiService.generateResponse(code);
    res.json({ response });
  } catch (error) {
    console.error('Error generating AI response:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
};

module.exports = aiController;
