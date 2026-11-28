
const { askAI } = require("../services/aiService");

// Chat with AI
const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message."
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                success: false,
                message: "Message is too long."
            });
        }

        const reply = await askAI(message);

        res.status(200).json({
            success: true,
            reply
        });

    } catch (error) {
        console.error("AI Chat Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to get an AI response."
        });
    }
};

module.exports = { chatWithAI };
