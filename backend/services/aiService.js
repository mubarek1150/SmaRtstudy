const OpenAI = require("openai");

let client;

const askAI = async (message) => {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not configured.");
    }

    if (!client) {
        client = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        });
    }

    const response = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",

        messages: [
            {
                role: "system",
                content:
                    "You are SmartStudy AI, a helpful educational assistant. " +
                    "Explain academic topics clearly and simply. " +
                    "Help students understand concepts and prepare for exams."
            },
            {
                role: "user",
                content: message
            }
        ]
    });

    return response.choices[0].message.content;
};

module.exports = {
    askAI
};