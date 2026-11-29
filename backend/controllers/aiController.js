const { askAI } = require("../services/aiService");

// POST /api/ai/chat
const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a message."
            });
        }

        const reply = await askAI(message.trim());

        return res.status(200).json({
            success: true,
            reply
        });

    } 
    catch (error) {
    console.error("AI ERROR MESSAGE:", error.message);
    console.error("AI ERROR STATUS:", error.status);
    console.error("AI ERROR CODE:", error.code);

    return res.status(500).json({
        success: false,
        message: "AI assistant could not process your request."
    });
}
};

module.exports = {
    chatWithAI
};