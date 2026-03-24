const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

async function listModels() {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    try {
        const models = await ai.models.list(); // Check if list exists in this SDK
        console.log("Available models:", JSON.stringify(models, null, 2));
    } catch (e) {
        console.error("Error listing models:", e.message);
    }
}
listModels();
