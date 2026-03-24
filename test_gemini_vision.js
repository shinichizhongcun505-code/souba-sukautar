const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');

dotenv.config();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                'Test',
                {
                    inlineData: {
                        data: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
                        mimeType: "image/jpeg"
                    }
                }
            ]
        });
        console.log("Success with response.text:", response.text);
    } catch (e) {
        console.error("Gemini API Error details:", e);
    }
}
test();
