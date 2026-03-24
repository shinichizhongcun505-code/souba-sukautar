const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');

dotenv.config();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'hello'
        });
        console.log("Success with response.text:", response.text);
    } catch (e) {
        console.error("Error:", e);
    }
}
test();
